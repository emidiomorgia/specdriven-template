<div align="center">

# specdriven-demo

**Spec-Driven Development pipeline for Claude Code: from the IDE plan mode to a verified feature branch, with full traceability on Backlog.md.**

[![Workflow](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-pipeline)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-agents%20%2B%20skills-D97757)](#-kit-structure)
[![Backlog.md](https://img.shields.io/badge/tasks-Backlog.md-0A7EA4)](https://github.com/MrLesk/Backlog.md)
[![Stack](https://img.shields.io/badge/stack-agnostic-555)](#-install-the-kit-on-a-new-project)

[Pipeline](#-pipeline) · [Install](#-install-the-kit-on-a-new-project) · [Upgrade](#-upgrade-the-kit-from-an-updated-file) · [Evolve](#-evolve-the-kit) · [Manual](#-manual-step-by-step-execution) · [Example](#-example-from-setup-to-the-first-change) · [Kit structure](#-kit-structure)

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
Who does what: 👤 = the tech lead (you) decides · 🤖 = Claude executes. Every box shows the **skill** (manual command `/…`) and the **agent**.

```mermaid
flowchart TD
  subgraph PM["① Draft on branch: you decide"]
    direction TB
    R["👤 Request<br/>(plan mode)"] --> E["🤖 Intake<br/>agent: sdd-explorer ×3 ∥<br/>ExitPlanMode"]
    E --> O["🤖 Open change<br/>skill: /sdd-change-init §A<br/>branch + draft plan.md"]
    O --> I["👤 Interview F/A/T<br/>skills: /sdd-interview · /sdd-bootstrap"]
    I --> DR["👤 Design review<br/>skill: /sdd-design-review<br/>agent: sdd-architect"]
    DR --> P["👤 Plan + F/A/T summary<br/>skill: /sdd-plan-proposal<br/>plan.md opened in editor"]
    P -->|"rejected: your edits"| P
  end
  subgraph EX["② Execution: Claude works"]
    direction TB
    C["🤖 Change init §B<br/>skill: /sdd-change-init<br/>agent: sdd-doc-keeper"] --> D["🤖 Develop ×N ∥<br/>skill: /sdd-execute<br/>agent: sdd-developer"]
    D --> V["🤖 Verify (independent)<br/>agent: sdd-verifier"]
    V -->|"FAIL (max 3)"| D
    V -->|"PASS: task Done"| G["🤖 Global verification<br/>agent: sdd-verifier GLOBAL"]
  end
  subgraph CLS["③ Closure: you approve"]
    direction TB
    CL["👤 Closure review F/A/T<br/>skill: /sdd-closure"] 
    K["🤖 Consolidate<br/>skill: /sdd-consolidate<br/>agent: sdd-doc-keeper"]
    M[("👤 Manual merge<br/>to main")]
    CL -->|approve| K --> M
  end
  P -->|approved| C
  G --> CL
  CL -->|"changes requested: rework R(n)"| D
```

| Phase | Manual command | Skill | Agent | You… |
|-------|----------------|-------|-------|------|
| 0 Intake | describe the request in plan mode | — | `sdd-explorer` ×3 ∥ | — (ends with `ExitPlanMode`) |
| 1 Interview | `/sdd-change-init` §A, then `/sdd-interview` (`/sdd-bootstrap` if the Profile is `UNSET`) | `sdd-change-init`, `sdd-interview`, `sdd-bootstrap` | main thread | answer, confirm the F/A/T recap in the opened `plan.md` |
| 1b Design review | `/sdd-design-review` | `sdd-design-review` | `sdd-architect` | accept or edit classes, methods, tests |
| 2 Plan | `/sdd-plan-proposal` | `sdd-plan-proposal` | `sdd-architect` (opt.) | approve, or describe edits (plan shown again) |
| 3 Change init | `/sdd-change-init` §B | `sdd-change-init` | `sdd-doc-keeper` | — |
| 4 Execute ⇄ Verify | `/sdd-execute` | `sdd-execute`, `backlog-md` | `sdd-developer` ×N ∥ ⇄ `sdd-verifier` | — |
| 5 Closure | `/sdd-closure` | `sdd-closure` | — | read the opened `closure-report.md`; approve, request changes, or suspend |
| 5b Rework | `/sdd-execute` (rework) | `sdd-execute` | as phase 4 | review the new closure review |
| 6 Consolidate | `/sdd-consolidate` | `sdd-consolidate` | `sdd-doc-keeper` | merge by hand |

**Skills ↔ agents map** (a skill is a procedure, an agent is a worker with limited tools):

```mermaid
flowchart LR
  subgraph Skills
    s1[sdd-interview · sdd-bootstrap]
    s2[sdd-design-review]
    s3[sdd-plan-proposal]
    s4[sdd-change-init]
    s5[sdd-execute]
    s6[sdd-closure]
    s7[sdd-consolidate]
  end
  subgraph Agents
    a1[sdd-explorer<br/>read-only]
    a2[sdd-architect<br/>read-only]
    a3[sdd-developer<br/>writes code]
    a4[sdd-verifier<br/>never edits code]
    a5[sdd-doc-keeper<br/>writes docs]
  end
  s1 -.-> a1
  s2 --> a2
  s3 --> a2
  s4 --> a5
  s5 --> a3
  s5 --> a4
  s7 --> a5
```
Cross-cutting skills: `backlog-md` (task conventions), `sdd-kit-evolve` (modify the pipeline), `sdd-setup-prompt` (regenerate the bundle).

## 🚀 Install the kit on a new project
Prerequisites: Node >= 18, git, `npm i -g backlog.md`.

**1. Copy the setup file** into the root of the project (it can be an empty folder):
```bash
mkdir booking-api && cd booking-api
cp /path/to/kit/SETUP_PROMPT.md .        # Italian kit: SETUP_PROMPT.it.md
```
**2. Open Claude Code in that folder and run:**
```text
Run @SETUP_PROMPT.md
```
**3. What happens** (no plan, no interview: the product setup comes later):

| Step | Action |
|------|--------|
| Mode | `.claude/kit/VERSION` missing → **install** |
| Preflight | checks `git`, `node >= 18`, `backlog`; asks before installing the Backlog.md CLI |
| Write | creates `CLAUDE.md`, `.claude/agents`, `.claude/skills`, `.claude/kit` verbatim (an existing non-kit `CLAUDE.md` is moved into §9 Overrides) |
| Setup | `node .claude/kit/setup.mjs`: `git init`, `backlog init`, docs skeleton, `.gitignore` |
| Verify | `node .claude/kit/build-setup-prompt.mjs --check` → exit 0 |
| Commit | `chore: bootstrap sdd kit` on `main` (the only commit allowed on `main`) |
| Report | table of added files, version, next step |

**4. Start working**: enable **plan mode** and describe your first request. The Profile is `UNSET`, so the plan starts with the bootstrap (`CHG-001`). See the [full example](#-example-from-setup-to-the-first-change).

## 🔄 Upgrade the kit from an updated file
Use it when a new `SETUP_PROMPT.md` is released (e.g. v1.5.1 → v1.6.0). Your Profile (§2) and Overrides (§9) are preserved.

```bash
git status                                  # the working tree must be clean
cp /path/to/new/SETUP_PROMPT.md .           # overwrite the old file at the root
```
```text
Run @SETUP_PROMPT.md
```

| Step | Action |
|------|--------|
| Mode | installed version < bundle version → **upgrade** (equal or higher: it stops and reports) |
| Branch | `kit/upgrade-v1.6.0` created from `main`, never on `main` |
| Write | overwrites every kit file; **preserves** the `SDD:PROFILE` and `SDD:OVERRIDES` blocks of `CLAUDE.md` |
| Migration | applies the `### Migration` sections of `KIT_CHANGELOG.md` to your Profile; an unmappable value is asked, never guessed |
| Removed files | lists kit files no longer in the bundle and asks before deleting; never touches non-kit skills and agents |
| Verify · Commit | `--check` exit 0 → `chore(kit): upgrade to v1.6.0` on the branch |
| Report | table of A/M/D files, version from → to, changelog excerpt |

Then **you** merge: `git switch main && git merge kit/upgrade-v1.6.0`. The pipeline never merges.

## 🧬 Evolve the kit
You can change the way of working at any time, even mid-change. Example: *"from now on the dev ⇄ verifier loop must allow 5 iterations"*.

```text
You:     from now on the dev ⇄ verifier loop allows 5 iterations
Claude:  (skill sdd-kit-evolve) Scope?  · Kit evolution (general)  · Project override  · One-off
You:     Project override
```

| Scope | Written in | In the bundle | Version bump |
|-------|-----------|---------------|--------------|
| **Kit evolution** (general rule) | `CLAUDE.md` §0–§8, §10 and `.claude/**` | yes | yes |
| **Project override** | `CLAUDE.md` §9 only | no | no |
| **One-off** | nothing (this session or change only) | no | no |

For a kit evolution Claude shows a delta, you approve, then it applies it:

| # | Kit file | Section | Op | Delta abstract |
|---|----------|---------|----|----------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | max iterations 3 → 5 |
| 2 | `CLAUDE.md` | §7 | M | same limit in the quality gates |

Bump: **MINOR** (new skill, agent, phase or section) · **PATCH** (wording) · **MAJOR** (incompatible state machine or artifact format).

Application: branch `kit/<slug>` from `main` (or the active change branch) → edit files → `VERSION` bump → entry in `KIT_CHANGELOG.md` → `/sdd-setup-prompt` regenerates `SETUP_PROMPT.md` → one commit `chore(kit): <summary>`. To spread it to other projects, copy the new `SETUP_PROMPT.md` there and run the [upgrade](#-upgrade-the-kit-from-an-updated-file).

| Command | What it does |
|---------|--------------|
| `/sdd-kit-evolve` | modifies the pipeline |
| `/sdd-setup-prompt` | regenerates `SETUP_PROMPT.md` |
| `/sdd-setup-prompt --check` | verifies the bundle is aligned |

> The Italian bundle `SETUP_PROMPT.it.md` is a separately maintained translation: after a kit evolution it is updated by hand (or in the Italian kit by its own generator).

## 🎮 Manual step-by-step execution
The pipeline is normally automatic. To drive it by hand, run the steps **in this order**. Skills are invoked with `/<name>`; agents by asking for them in natural language (e.g. "use sdd-explorer on ..."). Move to the next step only when the previous one has produced its output.

### Before the plan (plan mode on until step 2; then on the feature branch)
| Step | Command | What it does | Output |
|------|---------|--------------|--------|
| 1 | describe the request in plan mode | starts Phase 0 (intake) | — |
| 2 | agent `sdd-explorer` (up to 3 in parallel, one per area) | read-only reconnaissance: files, symbols, dependencies, tests, relevant ADRs | context map |
| 2b | `ExitPlanMode`, then `/sdd-change-init` §A | unlocks writes; creates branch `feature/CHG-NNN-<slug>` and the draft `plan.md` / `change-spec.md` (uncommitted) | branch, drafts |
| 3 | `/sdd-bootstrap` (only if Profile is `UNSET`) | detailed functional, architectural and technical setup interview; prepares `CHG-001-project-setup` | Project Profile |
| 4 | `/sdd-interview` | functional, architectural and technical interview via `AskUserQuestion`, no assumptions; closes with the F/A/T recap written in the draft `plan.md`, opened in the editor | decision log |
| 4b | `/sdd-design-review` (agent `sdd-architect`) | you decide classes, methods, signatures, placement, test classes and test methods | approved design |
| 5 | `/sdd-plan-proposal` (opt. agent `sdd-architect`) | composes the plan: F/A/T summary, change set, test plan, tasks in waves | `plan.md` opened in the editor |

**Approve the plan** via `AskUserQuestion` after reading `plan.md` in the editor (every approved `.md` shows its `⏱ Reading time`). If you reject it, describe the edits: the whole plan is re-opened until approved.

### After approval
| Step | Command | What it does | Output |
|------|---------|--------------|--------|
| 6 | `/sdd-change-init` §B | plan status `Approved`; with `sdd-doc-keeper` the ADR files, milestone and backlog tasks | ADRs, tasks |
| 7 | `/sdd-execute` | per wave: `sdd-developer` implements each task, `sdd-verifier` verifies it (max 3 iterations); on PASS the task is Done; then global verification and `feat(CHG-NNN)` commit | code, tests, backlog trace |
| 8 | `/sdd-closure` | writes `closure-report.md` (F/A/T closure review), opens it for your final verification and waits for your decision | review |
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

## 🧪 Example: from setup to the first change
*Illustrative walkthrough: project, names and answers are made up.* Goal: a small REST API for room bookings.

**0 · Install** (see above): `Run @SETUP_PROMPT.md` → kit on `main`, commit `chore: bootstrap sdd kit`.

**1 · First request** (plan mode on, Profile `UNSET`):
```text
You:     Build a REST API to book meeting rooms: create, list and cancel bookings.
Claude:  Phase 0: sdd-explorer finds an empty repo → greenfield. Starting the bootstrap interview.
```

**2 · Interview** (`sdd-bootstrap` + `sdd-interview`): Claude asks via `AskUserQuestion`, F → A → T, options with trade-offs, nothing assumed.

| Block | Question (excerpt) | Your answer |
|-------|--------------------|-------------|
| F | Actors? Core rules? | employee, admin · no overlapping bookings per room |
| A | Style and layout? | layered modular monolith · `api / domain / infra` |
| A | Dependency rules? | `api → domain`, `infra → domain`, `domain → ∅` |
| T | Language, framework, tests? | TypeScript 5 · Fastify · Vitest, test-after, `*.test.ts` next to the code |

It closes with the **F/A/T recap** and the Profile; you confirm:
```text
Functional     · create/list/cancel bookings · no overlaps · out of scope: auth
Architectural  · layered modular monolith · domain has no dependencies
Technical      · TypeScript 5 / Fastify / Vitest · error model: Result type
```

**3 · Design review** (`sdd-design-review`): you accept or edit the proposed classes and tests.

| # | Class | Op | Placement | Method — signature | Abstract |
|---|-------|----|-----------|--------------------|----------|
| 1 | `BookingService` | A | `domain` / service | `create(input: NewBooking): Result<Booking, BookingError>` | rejects overlaps, persists via port |
| 2 | `BookingRepository` | A | `infra` / adapter | `findOverlapping(room: RoomId, slot: Slot): Promise<Booking[]>` | query by room and time slot |

**4 · Plan**: `plan.md` opens in the editor (with its reading time), starting with the §0 F/A/T summary, the change set above, the test plan and the task waves (with a 400 LOC / 10 files budget per task). You answer *"approve"*, or *"rename `Slot` to `TimeSlot`"* and the plan is shown again.

**5 · Change init** (after approval): the branch `feature/CHG-001-project-setup` and `docs/changes/CHG-001-*` already exist since Phase 1; now the plan is marked `Approved`, and ADRs, milestone and tasks are created (`backlog board`).

**6 · Execute ⇄ Verify**: waves of `sdd-developer` on disjoint files, each task checked by an independent `sdd-verifier` (FAIL → fix → re-verify, max 3 iterations); then the global verification (build, lint, full test suite, change set conformity). Commit `feat(CHG-001): project setup and bookings`.

**7 · Closure**: a F/A/T review, within ~100 lines.
```text
Verdict: global verification PASS · Decision needed: final verification
Functional     · bookings can be created, listed, cancelled; overlaps rejected (AC-1..AC-4 ✓)
Architectural  · dependency rules ✓ · ADR-0001..0003 accepted
Technical      · build ✓ lint ✓ test 24/24 · coverage 87%
| File | Class | Method — signature | Abstract |
| src/domain/booking-service.ts | BookingService | create(input: NewBooking): Result<…> | overlap check + persist |
```
You choose **Approve**, **Request changes** (→ rework R1 on the same branch) or **Suspend**.

**8 · Consolidate** (after approval): spec, ADRs and changelog move into `docs/`, ROADMAP and README are updated, commit `docs(CHG-001): consolidate`.

**9 · Merge** (you): `git switch main && git merge feature/CHG-001-project-setup`.

**10 · Next change**: a new request in plan mode ("add room availability search") starts `CHG-002` with the same flow, minus the bootstrap: the Profile is now `SET`.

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

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · merge to `main` only after tech lead approval.
