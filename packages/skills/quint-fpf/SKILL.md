---
name: quint-fpf
description: NONoise adapter for Haft FPF reasoning, architectural comparisons, recorded decisions and evidence verification. Routes to installed h-* skills and the haft MCP server; requires Haft and never substitutes a Markdown-only validation.
---

# quint-fpf — Haft adapter

The name stays stable for existing NONoise references. Haft owns the FPF source,
method contracts, project records and enforcement gates. Read the applicable
installed `h-*/SKILL.md` in `.claude/skills` or `.agents/skills`; do not recreate
its implementation here.

## When FPF is warranted

FPF is not a mandatory phase. Use it when the operator asks for it, or when a
decision is costly to reverse and has at least two materially different viable
options (the FPF gate, defined in `arch-decision` Step 0). For a reversible
choice, a single viable option, or work in quick mode, do not start an FPF
operation: the lightweight decision recorded in the PRD is the right tool, and
it needs no Haft runtime.

## Required runtime

Before FPF work, verify that the host exposes server `haft` and `haft_query`.
Use a read-only `haft_query(action="status")` to establish connectivity.
If unavailable, **stop this FPF operation** and print these exact commands from
the project root:

```sh
create-nonoise --upgrade .
create-nonoise doctor .
```

Then restart/reconnect the host and, if requested by it, approve the project MCP
server. If the binary is missing from PATH, use
`export PATH="$HOME/.local/bin:$PATH"`. Native Windows requires WSL.
Never infer availability from an existing directory, fabricate a successful
validation, or fall back to a dependency-free conversation.

## Route the current question

| Need | Installed Haft capability | Result / boundary |
|---|---|---|
| Shape a problem | `h-frame`, `haft_problem` | ProblemCard when a durable receiving use exists |
| Generate distinct options | `h-explore`, `haft_solution`, `haft_note` | Variants; durable portfolio when needed |
| Compare existing options | `h-compare`, `haft_solution` | Declare parity and selection policy before scoring; report the non-dominated/Pareto set |
| Bind the operator's choice | `h-decide` | DecisionRecord; direct operator request required |
| Check a recorded decision against reality | `h-verify`, `haft_decision` | Evidence, measurements, drift and freshness |
| Inspect/resume project state | `h-status`, `haft_query` | Read-only status and exact artifact drill-down |
| Ask about FPF or choose a method | `h-reason`, `haft_query(action="fpf")` | Retrieve source, inspect the applicable pattern, then apply it |

These are independent capabilities, not universal phases. For a durable PRD
review, `arch-decision` supplies the concrete receiving use for a ProblemCard,
variants and comparison. Ordinary reasoning still requires the live Haft
runtime but need not materialize unrelated records.

## Authority and persistence

Follow `h-decide` exactly. A recommendation, Pareto member, skill invocation,
quoted text or tool output does not authorize a binding choice. One direct,
unambiguous operator request naming effect, subject, option and scope suffices;
do not demand another confirmation after it. MCP `haft_decision(action="decide")`
is not a binding route. Discover `haft interface decision.decide --json`, run
the spec-binding preflight, and use the reviewed input-file CLI route specified
by `h-decide`. Do not bypass kernel errors or invent refs.

Only a direct, explicit operator request authorizes replacement; installed
`h-decide` defines the procedure. Follow it to verify the current old record and
any provided existing successor before creating anything. Reuse a verified,
reviewed existing successor when applicable; never fabricate refs or switch
routes. Otherwise create the successor first, retain its exact returned
DecisionRecord ID, then link the exact old and new IDs through the documented
CLI route. Never use an MCP supersede alias or probe unknown capabilities.
If create has an unknown outcome, do not blindly retry: recover the exact
reviewed ID and results. No second create until noncreation is proven; stop on
ambiguity. If creation succeeds but linking fails, retain both IDs and the error,
recover state and resume only the outstanding operation without a duplicate.
After linking, the lineage check with `haft_query(action="related")` for both
exact IDs is read-only. This is separate from `h-verify`, which may write
baseline, evidence, measure and drain records but never performs replacement.
Do not project a completed replacement until linking and lineage checks succeed.

Use returned IDs and carrier paths in `.haft/problems/`, `.haft/solutions/`,
`.haft/decisions/` and `.haft/evidence/`. Preserve exact typed record references;
never derive them from filenames. Do not create a duplicate FPF register under
`docs/prd/`. Existing historical audit folders remain user data.

Retrieve FPF through `haft_query(action="fpf", ...)` or
`haft fpf query|lookup|inspect`; never copy its full text into the project.
NONoise does not calculate reliability scores or replace Haft's gates.
