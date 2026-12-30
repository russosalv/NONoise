import { afterAll } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import './offline.cjs';

// Child CLI tests inherit the same guard, including direct vitest invocations.
const preload = fileURLToPath(new URL('./offline.cjs', import.meta.url));
process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS ?? ''} --require=${JSON.stringify(preload)}`;

// Never consult or install into the developer's home, even in a direct vitest run.
const home = mkdtempSync(join(tmpdir(), 'nonoise-test-home-'));
process.env.HOME = home;
process.env.XDG_CONFIG_HOME = join(home, 'config');
afterAll(() => rmSync(home, { recursive: true, force: true }));
