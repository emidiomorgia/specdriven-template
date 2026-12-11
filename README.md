<div align="center">

# specdriven-demo

**Spec-Driven Development pipeline for Claude Code: from the IDE plan mode to a verified feature branch, with full traceability on Backlog.md.**

[![Workflow](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-pipeline)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-agents%20%2B%20skills-D97757)](#-kit-structure)
[![Backlog.md](https://img.shields.io/badge/tasks-Backlog.md-0A7EA4)](https://github.com/MrLesk/Backlog.md)
[![Stack](https://img.shields.io/badge/stack-agnostic-555)](#-quickstart)

[Pipeline](#-pipeline) · [Quickstart](#-quickstart) · [Kit structure](#-kit-structure)

🌐 **English** · [Italiano](README.it.md)

</div>

---

> **Project status:** stack and architecture are not defined yet. They will be set by `CHG-001` (bootstrap) at the first plan, and this README will be regenerated from the project template.

## ✨ Features
- **Zero commands**: the pipeline starts from any request in plan mode.
- **Architecture-agnostic**: no built-in style, modeling approach or test order; the tech lead defines them at setup and they live in the Project Profile.
- **Interview-first, no assumptions**: a structured interview (functional → architectural → technical) through in-IDE questions; inferred facts are only proposed for confirmation.
- **Tech-lead design**: the tech lead decides classes, methods, signatures, placement, test classes and test methods before the plan.
- **Tech-lead-grade plan**: mandatory table file → class → method with signature → placement → abstract, test plan, and tasks in parallel waves.
- **Reviewable tasks**: every task honors a review budget (LOC, files, 1 concern) measured by the verifier, and is checked by an independent `sdd-verifier`; the tech lead approves once, at closure.
- **Readable reviews**: plan, design and closure review each fit a page budget, and are always split **Functional · Architectural · Technical** with a file / class / method table (signature + abstract).
- **Parallel agents**: explorers at intake, developers on disjoint file sets, an independent verifier.
- **Full traceability**: every dev ⇄ verifier iteration is recorded as a comment on the Backlog.md tasks.
- **Git safe**: one feature branch per change, minimal commits, **never merge to `main`**.
- **Living docs**: per-change spec, ADR, plan and changelog, consolidated into the general spec, ADRs and changelog plus the roadmap.

## 🔁 Pipeline
```mermaid
flowchart LR
  R[Request<br/>plan mode] --> E[Intake<br/>sdd-explorer ×N]
  E --> I[Interview<br/>AskUserQuestion]
  I --> DR[Design review<br/>tech lead decides]
  DR --> P[Plan<br/>ExitPlanMode]
  P -->|approve| C[Change init<br/>branch + docs + backlog]
  C --> D[Dev ×N ∥] <--> V[Verifier]
  V -->|PASS: task Done| G[Global verification]
  G --> CL[Closure review F/A/T<br/>TL final verification]
  CL -->|changes requested| D
  CL -->|approve| K[Consolidate<br/>docs · roadmap · README]
  K --> M[(manual merge<br/>tech lead)]
```

| Phase | Skill | Agent |
|-------|-------|-------|
| Intake | — | `sdd-explorer` |
| Interview | `sdd-interview`, `sdd-bootstrap` | main thread |
| Design review | `sdd-design-review` | `sdd-architect`, main thread |
| Plan | `sdd-plan-proposal` | `sdd-architect` |
| Change init | `sdd-change-init` | `sdd-doc-keeper` |
| Execute ⇄ Verify | `sdd-execute`, `backlog-md` | `sdd-developer`, `sdd-verifier` |
| Closure / Rework | `sdd-closure` | — |
| Consolidate | `sdd-consolidate` | `sdd-doc-keeper` |

## 🚀 Quickstart
Prerequisites: Node >= 18, git, and `npm i -g backlog.md`.

1. Copy `SETUP_PROMPT.md` to the root of your project (new, or already equipped with the kit). For the Italian kit, use `SETUP_PROMPT.it.md` instead.
2. In Claude Code, run:
   ```text
   Run @SETUP_PROMPT.md
   ```
   It performs an **install**, or an **upgrade** if the kit is already present. The upgrade preserves Profile and Overrides and works on `kit/upgrade-vX.Y.Z`.
3. Enable **plan mode** and describe your first request: it produces `CHG-001` with the stack and architecture bootstrap.

To follow progress: `backlog board` or `backlog browser`.

## 🕹️ Manual step-by-step execution
The pipeline is normally automatic. To drive it by hand, run the steps **in this order**. Skills are invoked with `/<name>`; agents by asking for them in natural language (e.g. "use sdd-explorer on ..."). Move to the next step only when the previous one has produced its output.

### Before the plan (plan mode on)
| Step | Command | What it does | Output |
|------|---------|--------------|--------|
| 1 | describe the request in plan mode | starts Phase 0 (intake) | — |
| 2 | agent `sdd-explorer` (up to 3 in parallel, one per area) | read-only reconnaissance: files, symbols, dependencies, tests, relevant ADRs | context map |
| 3 | `/sdd-bootstrap` (only if Profile is `UNSET`) | detailed functional, architectural and technical setup interview; prepares `CHG-001-project-setup` | Project Profile |
| 4 | `/sdd-interview` | functional, architectural and technical interview via `AskUserQuestion`, no assumptions | decision log |
| 4b | `/sdd-design-review` (agent `sdd-architect`) | you decide classes, methods, signatures, placement, test classes and test methods | approved design |
| 5 | `/sdd-plan-proposal` (opt. agent `sdd-architect`) | composes the plan around the approved design: change set, test plan, tasks in waves | plan, closed with `ExitPlanMode` |

**Approve the plan** → only now do you leave plan mode. If you reject it, describe the edits: the whole plan is shown again until approved.

### After approval
| Step | Command | What it does | Output |
|------|---------|--------------|--------|
| 6 | `/sdd-change-init` | creates the `feature/CHG-NNN-<slug>` branch and (with `sdd-doc-keeper`) the change documents, milestone and backlog tasks | branch, `docs/changes/CHG-*`, tasks |
| 7 | `/sdd-execute` | per wave: `sdd-developer` implements each task, `sdd-verifier` verifies it (max 3 iterations), you review it as soon as it passes; then global verification and `feat(CHG-NNN)` commit | code, tests, backlog trace |
| 8 | `/sdd-closure` | presents the closure report for your final verification and waits for your decision | report |
| 8b | *(if you request changes)* `/sdd-execute` in rework mode | fixes on the same branch, commit `fix(CHG-NNN): rework R<n>`; then back to step 8 | rework commit |
| 9 | `/sdd-consolidate` | only after approval: moves spec, ADRs and changelog into the general docs, updates ROADMAP and README, closes the backlog, commit `docs(CHG-NNN)` | general docs |
| 10 | manual merge to `main` | done by you: the pipeline never merges or pushes | — |

In step 7 you can also go task by task: ask `sdd-developer` to implement a task, then `sdd-verifier` to verify it, and repeat until PASS.

### Support commands (any time)
| Command | What it does |
|---------|--------------|
| `backlog task list --plain -m "CHG-NNN <title>"` | status of the change's tasks |
| `backlog board` · `backlog browser` | visual progress |
| `/backlog-md` | task tracking conventions |
| `/sdd-kit-evolve` | modifies the pipeline itself |
| `/sdd-setup-prompt [--check]` | regenerates or verifies `SETUP_PROMPT.md` |

> **Resume**: on a `feature/CHG-*` branch, re-read `docs/changes/<CHG>/plan.md` and the task list, then restart from the step where you left off.

## 📁 Kit structure
```text
CLAUDE.md                      # rules, state machine, Project Profile, overrides
SETUP_PROMPT.md                # self-contained bundle for new projects (EN)
SETUP_PROMPT.it.md             # same bundle, Italian kit
README.it.md                  # Italian version of this README
.claude/
  agents/   sdd-explorer · sdd-architect · sdd-developer · sdd-verifier · sdd-doc-keeper
  skills/   sdd-interview · sdd-bootstrap · sdd-design-review · sdd-plan-proposal · sdd-change-init
            sdd-execute · sdd-closure · sdd-consolidate · backlog-md
            sdd-kit-evolve · sdd-setup-prompt
  kit/      VERSION · KIT_CHANGELOG.md · setup.mjs · build-setup-prompt.mjs
            templates/{change,project,report}
```

## 🧬 Evolving the pipeline
| Action | How |
|--------|-----|
| Modify the pipeline (even mid-change) | ask in natural language → skill `sdd-kit-evolve` (delta → approval → semver bump) |
| Regenerate the bundle | `/sdd-setup-prompt` |
| Verify bundle alignment | `/sdd-setup-prompt --check` |
| Version history | [.claude/kit/KIT_CHANGELOG.md](.claude/kit/KIT_CHANGELOG.md) |

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · merge to `main` only after tech lead approval.
