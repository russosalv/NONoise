# Haft v9.1.1-nonoise.2 release preparation

Status: unpublished candidate. No release asset was fetched or validated during
this offline NONoise change. The pin alone does not establish availability.
Historical v9.1.1-nonoise.1 validation and changelog entries remain historical.

Release order:

1. Finish and review the separate Haft source correction. Its installed
   `h-decide` must specify create-first replacement through the CLI, precise old
   and new DecisionRecord IDs, and recovery after partial failure. `h-verify`
   remains read-only. NONoise adapters defer to that contract.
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
