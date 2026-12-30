<p align="center">
  <img src="logos/nonoise-cat.png#gh-light-mode-only" alt="NONoise" height="120" />
  <img src="logos/nonoise-cat.png#gh-dark-mode-only" alt="NONoise" height="120" />
</p>

<h1 align="center">NONoise</h1>

<p align="center"><strong>An AI SDLC bootstrapper.</strong> One command turns an empty directory into a fully-wired, AI-ready project — with skills, a docs hierarchy, templated context files, and an advisor (Polly) that tells your team where they are in the SDLC and what to do next.</p>

<p align="center">
  <a href="#quickstart">Quickstart</a> ·
  <a href="docs/README.md">Documentation</a> ·
  <a href="docs/sdlc.md">SDLC flow</a> ·
  <a href="docs/skills-catalog.md">Skills</a> ·
  <a href="docs/cross-tool.md">Tool support</a>
</p>

> **🤖 AI agents:** if you were pointed at this repository to *install*, *update* or *upgrade* NONoise ("aggiorna", "installa", "update the skills") in a project, follow **[`UPDATE.md`](UPDATE.md)** — no need to clone or build this repo.

---

## What you get

```bash
npx create-nonoise my-project
cd my-project
# Open in Claude Code, or tell Copilot: "start polly"
```

The CLI asks which AI tools your team uses (Claude Code, GitHub Copilot), then scaffolds:

- **`src/`** — your code. Stack-agnostic: pick .NET, Node, Python, Rust, Go. The SDLC flow doesn't care.
- **`docs/`** — the six-folder source-of-truth hierarchy (`architecture/`, `requirements/`, `calls/`, `support/`, `prd/`, `sprints/`) — see [`docs/docs-hierarchy.md`](docs/docs-hierarchy.md).
- **`.claude/skills/`** (and `.agents/skills/` for Codex / Copilot CLI) — a library of **27 NONoise skills plus native vendor integrations**: Polly advisor, BMAD-derived personas, Haft FPF validator, the `codebase-memory` code graph, `reuse-first` and `docs-steward`, native [superpowers](https://github.com/obra/superpowers), design / ops / testing packs. For Claude Code, the [Regia](docs/regia.md) mod (`regia@claude-regia`) adds orchestration: the main session delegates, model and effort are chosen per task, and swarms of Claude, Codex, Qwen/Qoder and Copilot agents run on a dependency board.
- **Agents** (`.claude/agents/`, `.github/agents/`, `.codex/agents/`) — three NONoise agents (`graph-explorer`, `blueprint-architect`, `evidence-reviewer`) plus the reviewers and build resolvers selected by profile and `--stack`. See [`docs/agents.md`](docs/agents.md).
- **Context files for every selected tool** — `CLAUDE.md`, `.github/copilot-instructions.md`, `AGENTS.md`, `.cursor/rules.md`, `GEMINI.md` — generated from one source of truth.
- **`tools/md-extractor/`** and **`tools/devops-push/`** — Node CLIs ready to use.
- **`.nonoise/sdlc-flow.md`** — the SDLC flow Polly reads to detect where you are and suggest the next skill, sized per task as quick, medium or long ([development modes](docs/development-modes.md)).

---

## Why this exists

**Most AI tooling assumes a one-man-band developer with a chat window.** Real companies have analysts, architects, multiple developers, shadow testers. Different phases need different models — discovery and architecture are `[pair]` work on a large model; implementation is `[solo]` on a smaller one. The SDLC flow **annotates the mode for every step** so nobody wastes the wrong model on the wrong problem.

**A skill library is useless if nobody knows what to use when.** Polly is the advisor that removes that problem entirely. Invoke `/polly` whenever you're unsure what's next — she reads `.nonoise/sdlc-flow.md`, tells you where you are in the SDLC, and hands you the exact prompt to trigger the right skill.

<p align="center">
  <img src="logos/flow.png" alt="NONoise SDLC flow" width="100%" />
</p>

```
🚀 create-nonoise ──► 💡 /polly (advisor)
                          │
             reads .nonoise/sdlc-flow.md
             detects current phase
             suggests next skill
                          │
       📋 Requirements ──► 🔍 Discovery ──► 🏛️ Architecture ──► 📅 Sprint Planning
                                                                          │
                    ┌─────────────────────────────────────────────────────┘
                    ▼
             ⚙️ Implementation ──► 🧪 Unit & Integration ──► 🤖 Test Automation ──► ✅ Acceptance
                    ▲                                                                      │
                    └──────────────────────── 🔁 Next sprint ────────────────────────────┘
```

You never pick the wrong skill. You always know the next step.

**Canonical architectures beat exotic ones** because they're already in the parametric memory of every frontier LLM. NONoise's architectural skills push toward DDD, Clean Architecture, CQRS, standard REST — and make deviations justify themselves: a formal Haft FPF validation when the decision is costly to reverse and has real alternatives (the FPF gate), a lightweight decision recorded in the PRD otherwise. Every token you spend re-teaching the LLM your bespoke abstraction is a token it isn't spending on your actual problem.

**Local tooling, no service.** Everything runs inside your AI tool of choice. No server, no telemetry, no account. NONoise skills are plain Markdown; a `git clone` carries them between projects. Vendor plugins are installed through each harness; Claude project settings declare the dependencies for teammates. External tools (issue trackers, voice recorders, memory systems) are mentioned by Polly at the right moment — not wired, not required.

### Orchestration with Regia (Claude Code)

In Claude Code, orchestration belongs to [Regia](https://github.com/russosalv/claude-regia), a Claude Code mod that NONoise installs as the plugin `regia@claude-regia`. Regia makes the main session coordinate instead of doing all the work itself:

- **Three modes** — `/regia long|medium|quick [goal]`, the same three as NONoise's [development modes](docs/development-modes.md). `/polly long <goal>` hands back a prompt that starts with `/regia long`, so the mode is chosen once.
- **Model and effort per task** — picked for each subagent call from the task itself; a failed task retries one step higher.
- **Swarms** — Claude, Codex, Qwen/Qoder and Copilot agents on a board with dependencies and a parallelism limit; every task that writes gets its own git worktree. `/regia swarm` shows the boards.
- **One Qwen executor, two compatible commands** — the stable executor value stays `qwen`; Regia prefers a compatible `qwen` command and falls back to `qoder`, preserving the chosen family when a job resumes.
- **The plan as a task list, and questions with their context** — each decision that is yours arrives with where things stand, the options and a recommendation, and as a notification when you are away (`/regia away` / `/regia here`).
- **Surveillance and wake** — stuck agents are detected, and a session left alone is woken while the plan still has open items.
- **A live pane** beside the chat (`/regia`), and `/regia doctor` to see what is active.

Regia replaces the `swarm-router`, `copilot-delegate` and `gemini-delegate` skills, which NONoise no longer ships. Two limits follow. Regia is Claude-Code-only: Codex, Copilot, Cursor and Gemini CLI get the development-modes table in their context file and use their own subagent features. And Regia's executors are Claude, Codex, Qwen/Qoder and Copilot: delegation to Copilot CLI exists again, through Regia, while there is none to Gemini CLI.

How NONoise installs it, the mode mapping and the limits: [`docs/regia.md`](docs/regia.md). Full reference: [russosalv/claude-regia](https://github.com/russosalv/claude-regia).

---

## Quickstart

```bash
# Scaffold
npx create-nonoise my-project

# Enter the project and open your AI tool of choice
cd my-project
code .           # VS Code + Claude Code / Copilot
cursor .         # Cursor
# or in a terminal:
claude           # Claude Code CLI
```

> **GitHub Release fallback.** If the npm registry is temporarily unavailable for this package, you can install the exact same tarball directly from the GitHub Release attached to each tag:
>
> ```bash
> npx https://github.com/russosalv/NONoise/releases/download/v1.9.0/create-nonoise-1.9.0.tgz my-project
> ```

Invoke Polly whenever you're unsure what to do next:

- **Claude Code:** `/polly`
- **GitHub Copilot:** "start polly" / "avvia polly" / "run polly"
- **Cursor / Gemini CLI / Codex:** read `.claude/skills/polly/SKILL.md` and follow

Polly reads `.nonoise/sdlc-flow.md`, tells you where you are in the SDLC, and hands you the exact prompt to trigger the right skill. One message per invocation, then she terminates.

Size the process to the work: `/polly quick <goal>` for a fix, `/polly medium <goal>` for a feature inside an already-decided architecture, `/polly long <goal>` for the full flow. With a goal and no mode, Polly picks the lightest mode that fits. See [`docs/development-modes.md`](docs/development-modes.md).

A full walkthrough of the SDLC lives in [`docs/sdlc.md`](docs/sdlc.md); Polly's advisor model is documented in [`docs/polly.md`](docs/polly.md); the three modes in [`docs/development-modes.md`](docs/development-modes.md).

---

## Upgrading an existing NONoise project

Version 1.7 defaults to native vendor installation (upstream installers and plugins); `--vendor-mode embed` is the offline fallback. NONoise's own skills remain local, in `.claude/skills/` and, for Codex / Copilot CLI, `.agents/skills/`.

```bash
npx create-nonoise@latest --upgrade path/to/project
npx create-nonoise@latest doctor path/to/project
# Offline fallback: bundled vendor snapshots
npx create-nonoise my-project --vendor-mode embed
```

Upgrade refreshes NONoise skills and only the instruction text inside
`<!-- nonoise:begin vX.Y.Z -->` / `<!-- nonoise:end -->`. Existing instructions
outside the markers survive; older files gain a block after their title.
Known, unmodified 1.6.0 vendor files are removed by SHA-256 comparison; changed
or user-added files are preserved and listed. Superpowers stays pinned to
commit `b55764852ac78870e65c6565fb585b6cd8b3c5c9` (5.0.7); other vendors follow
upstream. The code graph is `codebase-memory-mcp`, installed with
`npm install -g codebase-memory-mcp@latest` and not pinned: upgrade moves it to the
latest release and also retires an unmodified graphify integration
(see [Code graph, FPF gate and development modes](#code-graph-fpf-gate-and-development-modes-19)).
Claude plugins are installed immediately at project scope and verified in the
registry; skill-creator uses its dedicated official plugin. Network failures get
two retries with increasing waits. Failed/missing installers leave exact recovery
commands and do not stop scaffolding. Embed includes the current unified impeccable skill.
The NONoise plugin marketplace is pinned to the CLI's release tag (`v<version>`).
For Claude Code, upgrade installs the [Regia](docs/regia.md) mod
(`regia@claude-regia`), which is not pinned and updates through its own marketplace.
The hand-over skills `swarm-router`, `copilot-delegate` and `gemini-delegate` (and
`codex-delegate`, retired in 1.7) are no longer shipped: Regia replaces them.
`--upgrade` removes pristine copies of them and keeps edited ones, which it lists.
NONoise no longer installs the Codex plugin `codex@openai-codex` itself; Regia
installs it when the `codex` CLI is on the machine.
See [installation](docs/installation.md) for plugin setup and `doctor` details.

Auto-detection guard: when you pass a positional path that already contains a `nonoise.config.json`, the CLI **never silently scaffolds over it**. Without `--yes` it prompts (Upgrade / Install the code graph only / Cancel); with `--yes` it aborts and prints the explicit `--upgrade` / `--code-graph-only` commands you should run instead.

---

## Read next

| If you want to … | Read |
|---|---|
| **See the big picture** — what NONoise is and isn't | [`docs/overview.md`](docs/overview.md) |
| **Understand the philosophy** — 5 noise sources, parametric memory, canonical patterns | [`docs/philosophy.md`](docs/philosophy.md) |
| **Follow the SDLC flow** — greenfield + brownfield, step by step | [`docs/sdlc.md`](docs/sdlc.md) |
| **Meet Polly** — advisor model, one-shot 4-block output, pair/solo modes | [`docs/polly.md`](docs/polly.md) |
| **Size the process** — quick / medium / long development modes, FPF gate | [`docs/development-modes.md`](docs/development-modes.md) |
| **Orchestrate in Claude Code** — Regia: modes, swarms, how NONoise installs it, limits | [`docs/regia.md`](docs/regia.md) |
| **See the team model** — why NONoise is team-first, not one-man-band | [`docs/team-model.md`](docs/team-model.md) |
| **Browse the skill catalog** — 40+ skills organized by domain | [`docs/skills-catalog.md`](docs/skills-catalog.md) |
| **Use the agents** — the three NONoise agents, the ECC reviewers per profile and `--stack` | [`docs/agents.md`](docs/agents.md) |
| **Understand the docs/ tree** — six folders, each a source of truth | [`docs/docs-hierarchy.md`](docs/docs-hierarchy.md) |
| **Check tool support** — Claude Code, Copilot, Cursor, Gemini CLI, Codex | [`docs/cross-tool.md`](docs/cross-tool.md) |
| **See external tools** Polly mentions (info-only) | [`docs/external-tools.md`](docs/external-tools.md) |
| **Install, build, and extend** the framework itself | [`docs/installation.md`](docs/installation.md) |

The same material feeds the public site at [NONoise-frmw-site](https://github.com/russosalv/NONoise-frmw-site).

---

## Development

Prerequisites: **Node `>=20`**, **pnpm `9.12.0`** (pinned via `packageManager`).

```bash
pnpm install                                           # workspace deps
pnpm --filter create-nonoise run build                 # build CLI + bundle assets
pnpm --filter create-nonoise exec vitest run           # full CLI suite, including host compatibility
pnpm -r run test                                       # every package's tests
pnpm -r run typecheck                                  # typecheck all
node scripts/sync-vendor.mjs                           # refresh vendored superpowers
```

Versioning via Changesets: `pnpm changeset` → `pnpm version` → `pnpm release`.

Full dev loop, skill authoring flow, and release process: [`docs/installation.md`](docs/installation.md).

---

## License and attribution

MIT (see `LICENSE`, landing with the first tagged release). Use of the framework or its methodology in any project — commercial or internal — requires visible attribution per `ATTRIBUTION.md`: a short "powered by NONoise" note in the project README or About section, pointing to this repository.

---

## Author

NONoise was created by **Alessandro Russo** ([@russosalv](https://github.com/russosalv)) as a lesson-learned, packaged and open-sourced so the method — not just one implementation — outlives the project it was born in.

## Acknowledgements

NONoise owes a specific debt to [ECC](https://github.com/affaan-m/ECC) (MIT), for two things:

- **A pinned snapshot.** The common agents, language reviewers, build resolvers, rules and process skills selected by `--profile` and `--stack` are an adapted copy of ECC at a fixed commit. Source, commit and adaptations: [`packages/skills/vendor/ecc/UPSTREAM.md`](packages/skills/vendor/ecc/UPSTREAM.md) and [`docs/ecc-integration.md`](docs/ecc-integration.md).
- **Inspiration.** NONoise's own agents (`graph-explorer`, `blueprint-architect`, `evidence-reviewer`) and the skills `reuse-first` and `docs-steward` were written by NONoise after studying ECC. Each one names, in its own text, the ECC agent or skill it draws on. See [`docs/agents.md`](docs/agents.md).

The other upstream projects NONoise integrates (superpowers, Impeccable, skill-creator, Haft, codebase-memory-mcp, Regia) are credited where they are described, in [`docs/skills-catalog.md`](docs/skills-catalog.md) and [`docs/installation.md`](docs/installation.md).

## Haft powers FPF

NONoise 1.7.0 requires Haft for FPF work in native and embed modes. Scaffold and
upgrade install the SHA-256-verified `russosalv/haft` fork `v9.1.1-nonoise.2` once
per machine in `~/.local/bin`, then initialize selected hosts non-interactively.
This candidate pin fixes upstream v9.1.0 initialization dates and decision
replacement order. It is not published yet; release is gated as described in
[release preparation](docs/haft-release-nonoise-2.md)
([planned release](https://github.com/russosalv/haft/releases/tag/v9.1.1-nonoise.2):
linux-amd64, linux-arm64, darwin-arm64). Windows users need WSL.

`quint-fpf` is the stable adapter name for Haft's `h-*` skills. Architecture
reviews persist ProblemCards, variants and decisions in `.haft/`; the explicit
Phase 5.5 operator choice precedes decision binding. PRDs link the returned IDs
and paths; old audit records are preserved. Without Haft MCP, FPF work stops
with `create-nonoise --upgrade .` / `create-nonoise doctor .`, without fallback.
See [installation](docs/installation.md#haft-required-fpf-runtime-170) and
[cross-tool integration](docs/cross-tool.md#haft-fpf-integration).

### Stack-specific agents and rules (1.8.0)

Use `--stack dotnet,angular`, `--stack typescript` or `--stack none` with the wizard or `--upgrade`. Accepted values: `dotnet`, `typescript`, `angular`, `web`, `python`, `go`, `rust`, `java`, `kotlin`, `cpp`, `swift`, `php`, `ruby`, `react`, `vue`, `flutter`, `fsharp`, or `none` (the thirteen from `python` on were added in 1.9 and install a language reviewer, a build resolver where ECC has one, and a rule group — no stack skills). The choice is saved in `nonoise.config.json`. The profile selects common ECC agents/rules and process skills; language rules, reviewers and stack skills follow `--stack`. Minimal excludes ECC capabilities. ECC is a pinned local MIT snapshot, never an auto-updating plugin. Upgrades preserve modified agents, rules and NONoise/ECC skills using SHA-256 ownership; `doctor` reports missing or modified ECC files.

[Full stack mapping and update procedure](docs/ecc-integration.md) · [Agents](docs/agents.md).

### Installation profiles, optional hooks and REA (1.8.0)

```sh
npx create-nonoise app --yes --profile developer --stack dotnet --ai claude-code,codex,copilot
npx create-nonoise --upgrade app --profile security
npx create-nonoise --upgrade app --with-rea
```

Choose `minimal`, `core` (default), `developer`, `security`, `brownfield` or `full`.
The saved profile drives scaffold, upgrade and doctor; older projects retain their
previous capabilities. Safety and formatting hooks are optional, standalone Node
scripts. REA 6.5.0 is enabled by `--with-rea` or brownfield/full, using only project
MCP configuration and compact schemas (172 tools; Node >=22.19).

See [profile table](docs/install-profiles.md), [verified hook formats](docs/hooks-compatibility.md), and [REA activation](docs/rea-integration.md).

### Code graph, FPF gate and development modes (1.9)

**Code graph.** [`codebase-memory-mcp`](https://github.com/DeusData/codebase-memory-mcp)
replaces graphify. It is one native binary (no Python, no `uv`, no LLM or API key)
for macOS, Linux and native Windows, and it is not pinned. A scaffold installs the
latest release with `npm install -g codebase-memory-mcp@latest` only when no binary
answers on `PATH`, and leaves an existing one alone. `--upgrade` and
`--code-graph-only` move it to the latest release. In between you update it whenever
you like with the same command; NONoise never downgrades it, and
`create-nonoise doctor` flags a version older than 0.12.0. NONoise registers the MCP
server in project-local config only (`.mcp.json`, `.vscode/mcp.json`, `.codex/config.toml`,
`.cursor/mcp.json`, `.gemini/settings.json`, according to the selected tools) and
ships the `codebase-memory` skill. The index lives in `~/.cache/codebase-memory-mcp/`,
outside the repository, and stays in sync while a session is open. Build it once
with `/index` or "index this repository".

```sh
npx create-nonoise@latest --upgrade path/to/project          # updates the code graph to the latest release, retires graphify
npx create-nonoise@latest --code-graph-only path/to/project  # narrow repair: latest binary + MCP config only
```

`--upgrade` removes the graphify pieces NONoise installed and can recognise as
unmodified (graphify skill folders, graphify hooks in `.claude/settings.json`,
`.nonoise/native-graphify.json`). It leaves `graphify-out/` and the graphify CLI
alone; delete the folder and run `uv tool uninstall graphifyy` when you no longer
need them. `--graphify-only` is still accepted as an alias of `--code-graph-only`.

**FPF gate.** `arch-decision` runs the formal Haft validation only when the gate
fires: you ask for it, or the decision is costly to reverse and the PRD has at
least two materially different viable options, or the PRD supersedes a Haft-bound
decision. Otherwise the choice is recorded in the PRD frontmatter as a lightweight
decision, with no Haft run.

**Regia.** For Claude Code, NONoise installs the
[Regia](https://github.com/russosalv/claude-regia) mod as the plugin
`regia@claude-regia` (native mode installs it at project scope; embed mode declares
it in `.claude/settings.json`). Regia is the orchestration layer: the main session
delegates, model and effort are chosen per task, and swarms of Claude, Codex,
Qwen/Qoder and Copilot agents run on a dependency board. The skills that did this by hand,
`swarm-router`, `copilot-delegate` and `gemini-delegate`, are retired; `--upgrade`
removes pristine copies and keeps edited ones. Regia also installs the Codex plugin
`codex@openai-codex` when the `codex` CLI is present, and the Qwen companion when
either a compatible `qwen` or `qoder` command is present, so NONoise no longer does.
Regia is Claude-Code-only. Its executors are Claude, Codex, Qwen/Qoder and Copilot:
delegation to Copilot CLI exists again, through Regia; there is none to Gemini CLI.
See [Regia](docs/regia.md).

**Development modes.** Every task is sized as quick, medium or long, chosen with
`/polly quick|medium|long <goal>` or inferred by Polly. In Claude Code the three
modes map one to one onto Regia's `/regia quick|medium|long`; Codex, Copilot, Cursor
and Gemini CLI apply them from their context file. See
[development modes](docs/development-modes.md).

**Agents and two new skills.** Every profile except `minimal` installs three
NONoise agents, converted for Claude Code (`.claude/agents/`), Copilot
(`.github/agents/`) and Codex (`.codex/agents/`); Cursor and Gemini CLI get none.
`graph-explorer` maps existing code through the code graph before design,
`blueprint-architect` turns a spec into a file-level blueprint with a build
sequence, and `evidence-reviewer` reviews a change and reports only findings it can
prove. Two skills join the standard bundle: `reuse-first` (an adopt / extend / build
decision before new code or a new dependency) and `docs-steward` (one owner document
per kind of fact; audit first, fixes on request). See [agents](docs/agents.md).

**Language stacks.** `--stack` now also accepts `python`, `go`, `rust`, `java`,
`kotlin`, `cpp`, `swift`, `php`, `ruby`, `react`, `vue`, `flutter` and `fsharp`.
Each installs the ECC reviewer for that language, its build resolver where ECC has
one, and its rule group, from the same pinned ECC commit. The ECC agents go from 10
to 31; no ECC skills were added for the new stacks.
