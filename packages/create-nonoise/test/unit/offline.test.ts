import { expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

it('blocks live routes before forwarding and forbids redirects from fixtures', () => {
  const guard = fileURLToPath(new URL('../offline.cjs', import.meta.url));
  // A fake transport proves this check cannot itself make a network request.
  const result = execFileSync(process.execPath, ['-e', `
    let calls = 0;
    globalThis.fetch = async (_, options) => { calls++; return options.redirect; };
    delete require.cache[require.resolve(${JSON.stringify(guard)})];
    require(${JSON.stringify(guard)});
    (async () => {
      for (const url of ['https://github.com/release', 'http://127.0.0.1.example.com/']) {
        try { await fetch(url); throw new Error('unexpected success'); }
        catch (error) { if (!error.message.startsWith('Offline test blocked fetch:')) throw error; }
      }
      if (calls !== 0) throw new Error('live transport reached');
      if (await fetch('http://127.0.0.1:1234/') !== 'error') throw new Error('redirect allowed');
      console.log(calls);
    })().catch(() => { process.exitCode = 1; });
  `], { encoding: 'utf8' });
  expect(result.trim()).toBe('1');
});
