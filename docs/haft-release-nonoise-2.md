# Haft v9.1.1-nonoise.2 release preparation

Status: unpublished candidate. No release asset was fetched or validated during
this offline NONoise change. The pin alone does not establish availability.
Historical v9.1.1-nonoise.1 validation and changelog entries remain historical.

Release order:

1. Finish and review the separate Haft source correction. Its installed
   `h-decide` must specify create-first replacement through the CLI, precise old
   and new DecisionRecord IDs, and recovery after partial or unknown outcomes.
   Only a direct explicit operator request authorizes replacement; installed
   skills define procedure. The post-link `haft_query(action="related")` lineage
   check for both IDs is read-only. `h-verify` may write baseline, evidence,
   measure and drain records, but never performs replacement. NONoise adapters
   defer to `h-decide`.
2. Publish the fork tag v9.1.1-nonoise.2 with all three assets:
   `haft-linux-amd64.tar.gz`, `haft-linux-arm64.tar.gz`, and
   `haft-darwin-arm64.tar.gz`. Verify each against release `checksums.txt` and
   smoke the reported version, init/upgrade, and corrected decision workflow.
3. Only after those gates pass, perform the approved NONoise version bump,
   including release fallback URLs per CLAUDE.md, and the main integration that
   triggers automatic tagging/publishing. This candidate does not run
   `changeset version`, consume pending changesets, or change package versions.

Local regression tests use disposable fixtures and mocked Haft operations;
they do not prove the unpublished binary's behavior or platform smoke results.

Candidate validation:

- `pnpm -r run typecheck`: passed.
- `pnpm --filter create-nonoise run build`: passed.
- `pnpm -r run test -- --maxWorkers=1 --minWorkers=1`: 27 files,
  324 tests passed, including 18 Haft tests. Final run used a temporary Node
  preload rejecting external fetches while allowing loopback fixture servers.
- `node packages/create-nonoise/bin/create-nonoise.mjs --help`: passed.
- Canonical snapshot updated only for the two adapter texts and their hashes.

The initial restricted run hit sandbox `EPERM` for tar and loopback listening;
the local-process/loopback rerun passed. An initial full-suite run attempted the
unpublished default GitHub checksum URL and returned 404; remaining runs blocked
external fetches. No unpublished release asset was downloaded. No real project
ledger or Deda workspace was used. Binary behavior and all-platform smoke remain
unverified until the separate fork release gates above pass.

Review follow-up validation (2026-12-30, local branch only):

- Removed skill-as-authorization language: only a direct explicit operator request
  authorizes replacement. Both adapters defer procedure to installed `h-decide`,
  require checking the current old record and any supplied existing successor,
  and stop on ambiguous create outcomes until exact reviewed IDs/results are
  recovered or noncreation is proven. No fabricated refs or alternate routes.
- The live-download source was `test/unit/native-vendor.test.ts`: upgrade tests
  mocked child processes as unavailable but left `installHaft` real, allowing
  fallback to the default GitHub checksum URL. A partial module mock now replaces
  only that installer and preserves real doctor coverage. Production is unchanged.
- Vitest setup gives each test file a disposable HOME/XDG_CONFIG_HOME. The
  fail-closed fetch preload permits only HTTP `127.0.0.1` fixture URLs, rejects
  redirects, and propagates through NODE_OPTIONS to child Node processes. Its
  regression uses a fake transport, proving rejected URLs never reach it.
  This is fetch isolation, not a general OS network sandbox; external CLI test
  tools are mocked or absent from the child PATH. No global installation ran.
- Used existing local pnpm cache only: PATH began with `$PWD/.git/toolbin` and
  the existing Node v24.11.1 bin; COREPACK_HOME was `$PWD/.git/corepack-cache`,
  COREPACK_ENABLE_NETWORK=0, HOME was `$PWD/.git/test-home`, and XDG_CONFIG_HOME
  was `$PWD/.git/test-home/config`. NODE_OPTIONS preloaded the absolute path to
  `packages/create-nonoise/test/offline.cjs` for all validation commands.
- `pnpm -r run typecheck`, `pnpm --filter create-nonoise run build`, and
  `node packages/create-nonoise/bin/create-nonoise.mjs --help`: passed.
- `pnpm --filter create-nonoise exec vitest run test/snapshot/canonical.test.ts -u
  --maxWorkers=1 --minWorkers=1`: passed; reviewed changes contain only adapter
  text and hashes. Final `pnpm -r run test -- --maxWorkers=1 --minWorkers=1`:
  **28 files, 325 tests passed**, including 18 Haft tests and the guard regression.
- No real user ledger was used. No network release validation, package version
  bump, push, tag or publication occurred. Pin remains the unpublished .2
  candidate; checksum-verified assets and all-platform smoke remain release gates.
