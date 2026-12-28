<div align="center">

<img src=".github/assets/st-logo.svg" alt="st — specdriven-template logo" width="128">

# st · specdriven-template

### Spec-Driven Development for Claude Code
**You decide. Claude drafts, builds and verifies. Every approval is a real `.md` file opened in your editor.**

[![Version](https://img.shields.io/badge/version-v1.1.0-8A2BE2)](.claude/kit/KIT_CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-2EA043)](LICENSE)

[Pipeline](#-the-pipeline) · [Sprints & ideas](#-sprints-ideas-and-burndown) · [Backlog.md & tracking pages](#-backlogmd-compatibility-and-tracking-pages) · [Quick start](#-quick-start) · [Full cycle](#-a-full-cycle-from-virgin-project-to-closed-user-story) · [Manual commands](#-the-same-cycle-with-manual-commands) · [Install](#-install-the-kit-on-a-new-project) · [Upgrade](#-upgrade-the-kit-in-a-project) · [Maintain the kit](#-maintain-the-kit-in-this-repository) · [FAQ](#-faq)

🌐 **English** · [Italiano](README.it.md)

</div>

---

## 📖 What is this
A **kit** you drop into any repository. It turns Claude Code into a disciplined pipeline: interview → spec → design → tasks → parallel development → independent verification → review, with a feature branch per user story and **no merge without you**.

| You get | How |
|---------|-----|
| **No assumptions** | a structured interview (Functional → Technical → Architectural); inferred facts are only proposed for confirmation |
| **You own the design** | classes, methods, signatures, placement, test classes and test methods are approved by you, together with the plan, before any code |
| **Files, not chat walls** | every approval point is a `.md` opened in your editor, with its **⏱ reading time** on line 2 |
| **One document standard** | `spec.md` · `design.md` · `tasks.md` for every user story, merged into the same three files at the project root |
| **Progress at a glance** | `ROADMAP.md` at the root: resume point, statistics, burndown and gantt, regenerated at every step |
| **Survives interruptions** | every answer, decision and state change is written to disk before going on: a new session resumes from `ROADMAP.md` |
| **Independent QA** | the agent that writes the code never verifies it (`sdd-developer` ≠ `sdd-verifier`) |
| **Reviewable work** | tasks capped at ~400 LOC / ~10 files / 1 concern; plan ≤ ~2 pages; closure review ≤ ~2 pages |
| **Full traceability** | spec, design, tasks, changelog and ADRs per user story + every dev ⇄ verifier iteration on Backlog.md |
| **Agile planning** | idea backlog → user stories → tasks (subtasks), grouped in sprints with an automatic burndown, all on Backlog.md |
| **Stack-agnostic** | no built-in style: architecture and test strategy live in the Project Profile **you** define |

---

## 🔁 The pipeline
👤 = you decide · 🤖 = Claude works. Plan mode (read-only) covers only the intake; branch, files and ROADMAP are created **before the interview**, and every block of answers is saved as it arrives. No code is written before you approve the plan.

```mermaid
flowchart TD
  P1["① Kit setup<br/>Run @SETUP_PROMPT.md"]:::tl --> P2
  subgraph PLANMODE["PLAN MODE · read-only"]
    direction TB
    P2["② Bootstrap (first user story only)<br/>/sdd-bootstrap<br/>intake"]:::tl
    P3["③ User story<br/>/sdd-interview<br/>intake · idea pick"]:::tl
  end
  IDEAS["💡 Idea backlog<br/>/sdd-idea · status Backlog"]:::tl
  SPR[("🏁 Sprint N · /sdd-sprint<br/>user story = parent task<br/>tasks = subtasks<br/>ROADMAP.md · burndown · gantt")]:::ai
  IDEAS -.->|"pick an idea"| P3
  P3 -.->|"park the request"| IDEAS
  P2 -->|"ExitPlanMode · branch opened"| A2
  P3 -->|"ExitPlanMode · branch opened"| A2
  subgraph BRANCH["FEATURE BRANCH feature/US-NNN-slug"]
    direction TB
    A2["📄 spec.md · design.md · tasks.md<br/>created now, state in ROADMAP.md"]:::file --> I2
    I2["②③ Interview F → T → A<br/>each block saved to spec.md<br/>then design draft in design.md"]:::tl -->|"no approval yet"| P4
    P4["④ Plan<br/>/sdd-plan-proposal<br/>tasks · ADR drafts · optional questions"]:::tl
    A4["📄 spec.md · design.md · tasks.md + ADR drafts<br/>opened in editor"]:::file
    P5["⑤ Execute ×N ∥<br/>/sdd-execute<br/>sdd-developer"]:::ai
    P6["⑥ Verify (independent)<br/>sdd-verifier · max 3 iterations"]:::ai
    P7["⑦ Closure review<br/>/sdd-closure"]:::tl
    A7["📄 tasks.md · Closure review<br/>opened in editor"]:::file
    P8["⑧ Consolidate<br/>/sdd-consolidate"]:::ai
    P4 --> A4 -->|"you approve"| P5
    A4 -.->|"sprint: active, or close + open next"| SPR
    P6 -.->|"subtask Done → burndown snapshot"| SPR
    P5 --> P6
    P6 -->|"FAIL → fix"| P5
    P6 -->|"global PASS"| P7 --> A7
    A7 -->|"changes requested: rework"| P5
    A7 -->|"you approve"| P8
  end
  P8 --> M[("👤 you merge to main")]:::tl
  classDef tl fill:#EEF2FF,stroke:#6366F1,color:#111
  classDef ai fill:#ECFDF5,stroke:#10B981,color:#111
  classDef file fill:#FFF7ED,stroke:#F97316,color:#111
```

| # | Phase | Who | Prompt that starts it | Manual command | You read & approve |
|---|-------|-----|-----------------------|----------------|--------------------|
| 1 | Kit setup / upgrade | 🤖 | `Run @SETUP_PROMPT.md` | same | — |
| 2 | Bootstrap *(first user story only)* | 👤 | *"Set up the project: …"* in plan mode | `/sdd-bootstrap` | — *(drafts only: the single approval is in Phase 4)* |
| 3 | User story interview | 👤 | *"Add feature X"* (or pick an idea) in plan mode | `/sdd-interview` | — *(drafts only: the single approval is in Phase 4)* |
| 4 | Plan | 👤 | *"Proceed with the plan"* | `/sdd-plan-proposal` | **`spec.md` + `design.md` + `tasks.md` + ADR drafts: the single approval gate** |
| 5 | Execute | 🤖 | *"Execute the plan"* | `/sdd-execute` | — |
| 6 | Verify | 🤖 | (inside Execute) | inside `/sdd-execute` | `tasks.md` → *Changelog* (informational) |
| 7 | Closure review | 👤 | *"Present the closure review"* | `/sdd-closure` | `tasks.md` → *Closure review* |
| 7b | Rework *(if you ask for changes)* | 🤖 | describe the changes | `/sdd-execute` (rework) → `/sdd-closure` | updated *Closure review* |
| 8 | Consolidate | 🤖 | *"Consolidate"* after approval | `/sdd-consolidate` | — |
| — | Idea capture *(any time)* | 👤 | *"Add idea: …"* | `/sdd-idea` | `ROADMAP.md` (*Ideas*) |
| — | Sprint open / close *(any time)* | 👤 | *"Close the sprint"* | `/sdd-sprint close` | `ROADMAP.md`, `docs/sprints/S<N>.md` |
| — | Merge | 👤 | — | `git merge --no-ff feature/US-NNN-<slug>` | — |

---

## 🏁 Sprints, ideas and burndown
Everything lives on Backlog.md, with its native entities only: **milestone = sprint · parent task = user story · subtask = task**. Ideas are tasks in the `Backlog` status.

```mermaid
flowchart LR
  I["💡 Idea<br/>task · status Backlog<br/>no milestone"] -->|"interview + plan approved<br/>converted in place"| C
  subgraph S["🏁 Milestone: Sprint N"]
    C["📘 Parent task = user story<br/>US-NNN · title"] --> T1["🔹 subtask = task<br/>US-NNN · Scaffold"]
    C --> T2["🔹 subtask = task<br/>US-NNN · Feature"]
    C --> T3["🔹 subtask<br/>US-NNN · Verification & closure"]
  end
  S -->|"/sdd-sprint close<br/>not Done → next sprint"| S2["🏁 Sprint N+1"]
```

**Task status** (Backlog.md columns):
```mermaid
stateDiagram-v2
  [*] --> Backlog: /sdd-idea
  Backlog --> ToDo: plan approved (idea → user story)
  ToDo --> InProgress: developer starts
  InProgress --> InReview: developer done
  InReview --> Done: verifier PASS
  InReview --> InProgress: FAIL or rework
  Done --> [*]
  state "To Do" as ToDo
  state "In Progress" as InProgress
  state "In Review" as InReview
```
The parent task is `In Progress` from Phase 5 and `Done` at consolidation; subtasks follow the diagram.

| You want to… | Do |
|--------------|----|
| park an idea | `/sdd-idea <text>` · or *"not now, park it"* at the start of a user story interview |
| keep the idea list tidy | `/sdd-idea list` · `prio TASK-N High` · `move TASK-N 500` · `drop TASK-N` (archived, reversible) |
| start a user story from an idea | start the user story interview (`/sdd-interview`): Claude lists the ideas and you pick one |
| place a user story in a sprint | asked at every new user story: **active sprint** · or **close it and open the next** |
| see state, burndown, gantt and progress | `ROADMAP.md` (root) · `docs/sprints/S<N>.md` · `backlog board` · `backlog browser` |
| close a sprint by hand | `/sdd-sprint close` |

**Rules**
- **Sprint 1** is opened with the bootstrap (US-001); the end date is asked, optional.
- **Closing a sprint** carries every parent task and subtask that is not `Done` to the new sprint automatically; `Done` ones stay in the closed sprint, which is archived and frozen.
- **Burndown unit** = subtasks not `Done`, per sprint, also for the running one. Backlog.md stores no completion date, so a snapshot row is appended to `docs/sprints/S<N>.csv` at every state change (subtask Done, scope added, carry-over). The ideal line spreads the scope of the first planning up to the end date and stays fixed when the scope changes.
- Idea capture and sprint operations stay **uncommitted** until the next user story's first `feat` commit (no commit on `main`).
- `ROADMAP.md`, the root `tasks.md` and `docs/sprints/*` are **generated** by `.claude/kit/scripts/sdd-roadmap.mjs`: never edit them by hand.

`ROADMAP.md` (excerpt, illustrative):
```markdown
## ▶️ Resume here
| User story                  | Phase     | Status         | Next step        | Branch                                |
|-----------------------------|-----------|----------------|------------------|---------------------------------------|
| US-002 Availability search  | 5 Execute | 🔵 In progress | wave 1: TASK-7.2 | `feature/US-002-availability-search`  |

## 📊 Statistics
| Metric                 | Value                                                          |
|------------------------|----------------------------------------------------------------|
| User stories completed | █████░░░░░ 1/2 (50%)                                           |
| Tasks done             | ███████░░░ 6/9 (67%)                                           |
| Active sprint          | [Sprint 2](docs/sprints/S2.md) · 2026-12-27 · 4 days left      |
```
Below the statistics come the **burndown** of the active sprint and the **gantt** of the whole project (GitHub and recent VS Code previews render them; a snapshot table is the fallback):
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2563eb, #f97316"}}}}%%
xychart-beta
  title "Sprint 2 burndown - remaining subtasks"
  x-axis ["start", "12-21", "12-22", "12-23", "12-24", "12-25", "12-26", "12-27"]
  y-axis "subtasks" 0 --> 4
  line [4, 3.43, 2.86, 2.29, 1.71, 1.14, 0.57, 0]
  line [4, 4, 4, 3]
```
**Legend:** 🟦 ideal (tasks of the first planning spread linearly up to the end date) · 🟧 actual

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %m-%d
  inclusiveEndDates
  section Sprint 1
    US-001 Project setup :done, us_001_s1, 2026-12-08, 2026-12-18
  section Sprint 2
    US-002 Availability search :active, us_002, 2026-12-19, 2026-12-25
    TASK-7.1 Domain search :done, task_7_1, 2026-12-21, 2026-12-23
    TASK-7.2 Repository query :active, task_7_2, 2026-12-22, 2026-12-23
    TASK-7.3 API endpoint (planned) :task_7_3, 2026-12-24, 2026-12-24
    TASK-7.4 Verification & closure (planned) :task_7_4, 2026-12-25, 2026-12-25
    Sprint 2 end :milestone, s2_end, 2026-12-27, 0d
```
Done and active bars use recorded dates. Bars marked *planned* are only queued after their dependencies with a nominal 1-day length: they are not estimates. Under the gantt, the **hourly detail** shows the subtasks of the last 24 hours of work on an hour-by-hour gantt and table (start, end, duration in local time). The page ends with the tables of user stories, sprints and ideas; `docs/sprints/S<N>.md` adds the progress charts of each sprint.

---

## 📊 Backlog.md compatibility and tracking pages
The kit does not invent a tracker: the `backlog/` folder is **native [Backlog.md](https://github.com/MrLesk/Backlog.md)** (tasks and milestones as markdown files, statuses in `backlog/config.yml`). Everything the kit writes is a normal Backlog.md entity, so you can open the same data with the Backlog.md tools at any time; the kit-generated pages are a read-only view on top.

| You want to see… | Where | Notes |
|------------------|-------|-------|
| **where the project stands** and what comes next | `ROADMAP.md` (root) | resume point, statistics, burndown, gantt, user stories, sprint index, idea backlog |
| **what the system does** | `spec.md` (root) | merge of the `spec.md` of every approved user story, by functional area |
| **how it is built** | `design.md` (root) · `docs/adr/` | merge of the `design.md` of every approved user story: architecture, areas, main elements, decisions in force |
| **every task and changelog** | `tasks.md` (root) | merge of the `tasks.md` of every user story, the ones in flight included |
| one **sprint**: user stories, tasks, burndown, progress | `docs/sprints/S<N>.md` | user story → task tree with status icons; burndown line, pie and bar chart |
| the live **board** | `backlog board` (terminal) · `backlog browser` (web UI) | native Backlog.md views of the same tasks |

How they stay current:
- `ROADMAP.md`, the root `tasks.md` and `docs/sprints/*` are **generated** by `.claude/kit/scripts/sdd-roadmap.mjs` from Backlog.md and from the *state row* on top of each user story's `tasks.md`. It runs at every checkpoint: user story opened, each interview block, plan approval, each task started or done, verification, closure, sprint and idea operations. Never edit them by hand.
- The history behind the charts (`docs/sprints/S<N>.csv`, `docs/sprints/timeline.csv`) is append-only: Backlog.md stores no completion date, so do not delete these files.
- The root `spec.md` and `design.md` are written at consolidation (Phase 8), so they describe only approved work.
- Because the source of truth is Backlog.md, moving a task on the board (or editing it with the `backlog` CLI) is picked up at the next sync: run `/sdd-sprint report` to regenerate the pages.

---

## ⚡ Quick start
Prerequisites: **Node ≥ 18**, **git**, **Backlog.md CLI** (`npm i -g backlog.md`), Claude Code in VS Code (or any IDE/terminal).

```bash
mkdir booking-api && cd booking-api
cp /path/to/specdriven-template/SETUP_PROMPT.md .        # Italian kit: SETUP_PROMPT.it.md
```
In Claude Code, inside that folder:
```text
Run @SETUP_PROMPT.md
```
Then enable **plan mode** and describe the product:
```text
Build a REST API to book meeting rooms: create, list and cancel bookings.
```
Claude starts the bootstrap interview. From here follow [the full cycle](#-a-full-cycle-from-virgin-project-to-closed-user-story).

---

## 🧭 A full cycle: from virgin project to closed user story
Two routes lead to the same result: **by prompt** (natural language, Claude picks the skill) or **by manual commands** (you type each `/skill`). This section follows the prompt route; the [next one](#-the-same-cycle-with-manual-commands) lists the commands.

> **Reading time** — every file Claude opens in the editor starts with `⏱ Reading time: ~N min` (words ÷ 200). Plan (the three files together) ≤ ~2 pages, closure review ≤ ~2 pages, design tables ≤ ~1 page.

### Step 1 · Kit setup (once per project)
```text
You:    Run @SETUP_PROMPT.md
Claude: install mode · preflight git/node/backlog · writes CLAUDE.md, .claude/** · commit "chore: bootstrap sdd kit" on main
```

### Step 2 · Bootstrap — the project setup user story (US-001)
Plan mode on (read-only, intake only), Profile still `UNSET`.
```text
You:    Build a REST API to book meeting rooms: create, list and cancel bookings.
Claude: (sdd-bootstrap) greenfield detected. Leaves plan mode, opens the branch and the three files,
        then the interview, one block at a time, options with trade-offs:
        F · Functional    actors, use cases, business rules, out of scope
        T · Technical     language, frameworks, test strategy, lint, CI, error model
        A · Architectural style, topology, layout, dependency rules, persistence
```
Step by step, Claude:
1. leaves plan mode and opens branch **`feature/US-001-project-setup`**;
2. creates `spec.md`, `design.md` and `tasks.md` in `docs/userstories/US-001-project-setup/`, and `ROADMAP.md` shows the user story;
3. interviews you, saving every block to `spec.md` as soon as you answer (stop whenever you want: the next session restarts from the first unanswered block);
4. drafts Profile and scaffolding design in `design.md` (`sdd-architect`);
5. **asks no approval yet**: goes straight to Step 4, where the complete plan is opened in your editor for the single approval.

### Step 3 · User story interview (every later user story)
Plan mode on, Profile `SET`.
```text
You:    Add room availability search.        (or: pick an idea from the Backlog — Claude lists them first)
Claude: (sdd-interview) intake with sdd-explorer, then leaves plan mode.
        Sprint: place in Sprint 1 (active) · or close it and open Sprint 2 (unfinished work is carried over).
        Opens branch feature/US-002-availability-search → spec.md, design.md, tasks.md, ROADMAP updated.
        Interview F → T → A: each answer confirmed, nothing assumed, each block saved at once. Then the design draft.
```
What each file contains:

| File | Content |
|------|---------|
| `spec.md` | TL summary **Functional · Architectural · Technical** (≤ 5 lines each) · Decision Log (every row sourced `TL` or `TL-confirmed`) · FR, NFR, AC · out of scope |
| `design.md` | architecture · change set: **file → class → method with full signature → placement → abstract** · test plan: test file, class, method, AC |
| `tasks.md` | **state row** (phase, status, next step) · task breakdown · risks · later: changelog and closure review |
| `adr/` | architecture decisions proposed by the user story |

### Step 4 · Plan
```text
You:    Proceed with the plan.
Claude: (sdd-plan-proposal) may ask a few questions on task definition (flags, rollout, ADR options), then completes the files:
        ADR drafts · tasks in parallel waves (≤ ~400 LOC, ≤ ~10 files, 1 concern each) · risks · out of scope
        → spec.md, design.md, tasks.md and ADR drafts opened in the editor
You:    Approve.   (or: "rename Slot to TimeSlot" → file updated, affected tasks re-derived, whole plan re-opened)
Claude: status → Approved · parent task "US-002 · …" in Sprint 1 (the idea, if any, converted in place) + one subtask per plan task · ROADMAP with burndown and gantt
```

### Steps 5–6 · Execute and verify
```text
You:    Execute the plan.
Claude: (sdd-execute) wave 1: one sdd-developer per task, disjoint files, in parallel
        each task → sdd-verifier (separate agent): PASS → Done (+ ROADMAP updated) · FAIL → fix and re-verify (max 3, then it asks you)
        all tasks Done → GLOBAL verification (build, lint, full tests, AC → test matrix, diff vs change set)
        commit  feat(US-002): availability search     · tasks.md (Changelog) opened for information
```

### Step 7 · Closure review
```text
You:    Present the closure review.
Claude: (sdd-closure) writes the closure review in tasks.md and opens it. In chat: a 5-line verdict.
```
The review: Functional · Architectural · Technical summary, AC → test table, quality gates, and the **executed change set** (`file · class · method — signature · abstract · conforms ✓/Δ`), plus a *TL final verification* checklist (build, lint, test, `git diff main...HEAD --stat`).

Your choices: **Approve** · **Request changes** (→ rework on the same branch, commit `fix(US-002): rework R1 …`, review re-opened as R1) · **Suspend**.

### Step 8 · Consolidate and merge
```text
You:    Consolidate.
Claude: (sdd-consolidate) spec.md and design.md merged into the root ones · ADRs → docs/adr/ · parent task Done · ROADMAP, root tasks.md · README · commit docs(US-002): consolidate
You:    git switch main && git merge --no-ff feature/US-002-availability-search     # Claude never merges
```

---

## 🎮 The same cycle with manual commands
Skills are typed as `/name`; agents are requested in natural language. Move on only when the previous step produced its output.

| Step | You type | Mode | What happens | Output you check |
|------|----------|------|--------------|------------------|
| 1 | `Run @SETUP_PROMPT.md` | — | install or upgrade the kit | commit on `main` |
| 2 | enable plan mode → `/sdd-bootstrap` | plan mode, then branch | intake; `ExitPlanMode`, branch `feature/US-001-project-setup`, the three files; setup interview F → T → A saved block by block; Profile and scaffolding design | `spec.md`, `design.md`, `ROADMAP.md` |
| 3 | enable plan mode → `/sdd-interview` | plan mode, then branch | idea pick, intake; `ExitPlanMode`, sprint placement, branch `feature/US-NNN-<slug>`, the three files; interview F → T → A saved block by block; design draft | `spec.md`, `design.md`, `ROADMAP.md` |
| 4 | `/sdd-plan-proposal` | branch | questions (opt.), tasks, ADR drafts; on approval `/sdd-userstory-init` §B runs | `spec.md`, `design.md`, `tasks.md`, `adr/ADR-*.md` |
| 4b | `/sdd-userstory-init` | branch | only if you need to run it by hand: status `Approved`, sprint applied, parent task + subtasks, ROADMAP | `backlog board`, `ROADMAP.md` |
| 5 | `/sdd-execute` | branch | waves of `sdd-developer`; each task goes to `sdd-verifier` | code, tests |
| 6 | *(inside `/sdd-execute`)* · by hand: *"use sdd-verifier on TASK-3"* | branch | per-task PASS/FAIL, then GLOBAL verification, commit `feat(US-NNN)` | `tasks.md` → *Changelog* |
| 7 | `/sdd-closure` | branch | closure review + approval question | `tasks.md` → *Closure review* |
| 7b | describe changes → `/sdd-execute` → `/sdd-closure` | branch | rework round R<n>, commit `fix(US-NNN): rework R<n>` | updated *Closure review* |
| 8 | `/sdd-consolidate` | branch | merge into the root docs, commit `docs(US-NNN): consolidate` | root `spec.md`, `design.md`, `tasks.md`, `ROADMAP.md` |
| 9 | `git switch main && git merge --no-ff feature/US-NNN-<slug>` | main | **you** merge | — |

You never type `ExitPlanMode`, the branch creation, or the approvals: the skills do them, and you answer the question that follows the opened file.

**Support commands (any time)**

| Command | What it does |
|---------|--------------|
| `/sdd-idea <text>` · `list` · `prio` · `move` · `drop` | idea backlog (status `Backlog`) |
| `/sdd-sprint` · `open` · `close` · `report` | sprint status, open, close with carry-over, regenerate ROADMAP and sprint docs |
| `backlog task list --plain -l us-NNN` | state of the user story's parent task and subtasks |
| `backlog board` · `backlog browser` | visual progress |
| `/backlog-md` | task tracking conventions |
| `/sdd-kit-evolve` | change the pipeline itself |
| `/sdd-setup-prompt` · `--check` | regenerate / verify `SETUP_PROMPT.md` |

> **Resume**: say *"continue"*. Claude reads `ROADMAP.md` (*Resume here*), then the state row of the user story's `tasks.md` and its subtasks, and restarts from the exact step: next interview block, plan approval, running wave, closure.

---

## 🚀 Install the kit on a new project
```bash
mkdir booking-api && cd booking-api
cp /path/to/specdriven-template/SETUP_PROMPT.md .        # Italian kit: SETUP_PROMPT.it.md
```
```text
Run @SETUP_PROMPT.md
```

| Step | Action |
|------|--------|
| Mode | `.claude/kit/VERSION` missing → **install** |
| Preflight | checks `git`, `node >= 18`, `backlog`; asks before installing the Backlog.md CLI |
| Write | creates `CLAUDE.md`, `.claude/agents`, `.claude/skills`, `.claude/kit` verbatim (an existing non-kit `CLAUDE.md` is moved into §9 Overrides) |
| Setup | `node .claude/kit/setup.mjs`: `git init`, `backlog init`, docs skeleton, `.gitignore`, first `ROADMAP.md` |
| Verify | `node .claude/kit/build-setup-prompt.mjs --check` → exit 0 |
| Commit | `chore: bootstrap sdd kit` on `main` (the only commit allowed on `main`) |
| Report | table of added files, version, next step: *plan mode + `/sdd-bootstrap`* |

Existing project (brownfield)? Same steps: the bootstrap interview then starts from what `sdd-explorer` detects, each fact proposed as `(Detected)` and never applied without your answer.

---

## 🔄 Upgrade the kit in a project
Use it when a new `SETUP_PROMPT.md` exists (e.g. v1.0.0 → v1.1.0). Your **Profile (§2)** and **Overrides (§9)** are preserved.

```bash
git status                                                   # working tree must be clean
cp /path/to/specdriven-template/SETUP_PROMPT.md .            # overwrite the old file at the root
```
```text
Run @SETUP_PROMPT.md
```

| Step | Action |
|------|--------|
| Mode | installed version < bundle version → **upgrade** (equal or higher: stops and reports) |
| Branch | `kit/upgrade-v1.1.0` from `main`, never on `main` |
| Write | overwrites every kit file; **preserves** the `SDD:PROFILE` and `SDD:OVERRIDES` blocks of `CLAUDE.md` |
| Migration | applies the `### Migration` sections of `KIT_CHANGELOG.md` to your Profile and documents; files to move or delete are shown to you first, an unmappable value is asked, never guessed |
| Removed files | lists kit files no longer in the bundle and asks before deleting; never touches non-kit skills and agents |
| Verify · Commit | `--check` exit 0 → `chore(kit): upgrade to v1.1.0` on the branch |
| Report | table of A/M/D files, version from → to, changelog excerpt |

Then **you** merge: `git switch main && git merge kit/upgrade-v1.1.0`. Upgrade with a user story in progress? Do it on the user story's branch: new rules apply from the next phase.

**From v1.0.0 to v1.1.0 the document format changes**:

| Before | After |
|--------|-------|
| `docs/FUNCTIONAL_SPEC.md` | `spec.md` (root) |
| Profile and accepted ADRs | summarised in the new `design.md` (root) |
| `docs/ROADMAP.md`, `SPRINTS.md` | `ROADMAP.md` (root, generated) |
| `docs/CHANGELOG.md` | kept as history; from now on the changelog is in the root `tasks.md` |
| user story in flight: `userstory-spec.md`, `plan.md`, `changelog.md`, `closure-report.md` | split verbatim into `spec.md`, `design.md`, `tasks.md` |
| closed user stories | untouched |

If your project already has its own `spec.md`, `design.md`, `tasks.md` or `ROADMAP.md` at the root, the kit does not overwrite it: Claude asks you what to do.

---

## 🔧 Maintain the kit in this repository
This repo (`specdriven-template`) is the **source of truth** of the kit. Projects receive it through `SETUP_PROMPT.md`.

**Change the way of working** (any time):
```text
You:    from now on the dev ⇄ verifier loop allows 5 iterations
Claude: (sdd-kit-evolve) Scope?  Kit evolution · Project override · One-off
```

| Scope | Written in | In the bundle | Version bump |
|-------|-----------|---------------|--------------|
| **Kit evolution** (general rule) | `CLAUDE.md` §0–§8, §10 and `.claude/**` | yes | yes |
| **Project override** | `CLAUDE.md` §9 only | no | no |
| **One-off** | nothing | no | no |

For a kit evolution Claude shows a delta table (`file · section · op · abstract`), you approve, then it applies it. Bump: **MAJOR** incompatible state machine or artifact format · **MINOR** new skill, agent, phase or section · **PATCH** wording.

**Release checklist, by hand or via `/sdd-kit-evolve`:**
```bash
git switch main && git switch -c kit/<slug>                 # or stay on the active user story branch
# 1. edit CLAUDE.md §0–§8,§10 / .claude/skills / .claude/agents / .claude/kit/templates
echo "1.1.0" > .claude/kit/VERSION                          # 2. bump
# 3. add "## v1.1.0 — YYYY-MM-DD" on top of .claude/kit/KIT_CHANGELOG.md (Added / Changed / Removed / Migration)
node .claude/kit/build-setup-prompt.mjs                     # 4. regenerate SETUP_PROMPT.md (validates skill/agent references)
node .claude/kit/build-setup-prompt.mjs --check             # 5. must exit 0
# 6. update SETUP_PROMPT.it.md and README.it.md by hand (Italian kit is maintained separately)
git add -A && git commit -m "chore(kit): v1.1.0 <summary>"  # 7. one commit, then you merge
```
Release: tag the merged commit on `main` (`git tag vX.Y.Z && git push origin vX.Y.Z`); `.github/workflows/release-setup.yml` publishes a GitHub Release with `SETUP_PROMPT.md` and `SETUP_PROMPT.it.md` as assets.

Distribute: copy the new `SETUP_PROMPT.md` into each project and run the [upgrade](#-upgrade-the-kit-in-a-project).

| Command | What it does |
|---------|--------------|
| `/sdd-kit-evolve` | modifies the pipeline (delta → approval → apply → bump → bundle) |
| `/sdd-setup-prompt` | regenerates `SETUP_PROMPT.md` |
| `/sdd-setup-prompt --check` | verifies the bundle is aligned |

> `SETUP_PROMPT.md` is generated and deterministic (it resets §2 and §9). `SETUP_PROMPT.it.md` and `README.it.md` are maintained by hand.

---

## 🧪 Worked example
*Illustrative: project, names and answers are made up.* Goal: a small REST API for room bookings.

**Bootstrap interview** (one block per round, `AskUserQuestion`, nothing assumed)

| Block | Question (excerpt) | Your answer |
|-------|--------------------|-------------|
| F | Actors? Core rules? | employee, admin · no overlapping bookings per room |
| T | Language, framework, tests? | TypeScript 5 · Fastify · Vitest, test-after, `*.test.ts` next to the code |
| A | Style and layout? Dependencies? | layered modular monolith · `api / domain / infra` · `api → domain`, `infra → domain`, `domain → ∅` |

**What opens in your editor** (`spec.md` and `design.md`, excerpts)
```markdown
# US-001 · Project setup — Spec
⏱ Reading time: ~2 min

## TL summary
| Axis          | What changes and why |
|---------------|----------------------|
| Functional    | create / list / cancel bookings · no overlaps · out of scope: auth |
| Architectural | layered modular monolith · domain has no dependencies |
| Technical     | TypeScript 5 / Fastify / Vitest · error model: Result type |
```
```markdown
# US-001 · Project setup — Design
⏱ Reading time: ~2 min

## Change set
| # | File | Op | Class | Placement | Method — signature | Abstract |
|---|------|----|-------|-----------|--------------------|----------|
| 1 | src/domain/booking-service.ts | A | BookingService | domain / service | create(input: NewBooking): Result<Booking, BookingError> | rejects overlaps, persists via port |
| 2 | src/infra/booking-repository.ts | A | BookingRepository | infra / adapter | findOverlapping(room: RoomId, slot: Slot): Promise<Booking[]> | query by room and time slot |
```
You answer *"rename `Slot` to `TimeSlot`"* → the plan is updated and re-opened → *Approve*.

**Execution and closure**: waves of `sdd-developer` on disjoint files, independent `sdd-verifier` on each task, global verification, commit `feat(US-001): project setup`. The closure review opens in `tasks.md`:
```text
⏱ Reading time: ~5 min
Verdict: global verification PASS · Decision needed: final verification
Functional     · bookings can be created, listed, cancelled; overlaps rejected (AC-1..AC-4 ✓)
Architectural  · dependency rules ✓ · ADR-0001..0003 proposed
Technical      · build ✓ lint ✓ test 24/24 · coverage 87%
```
You choose **Approve** → consolidate → you merge. The next request ("add room availability search") starts `US-002` with the same flow, minus the bootstrap: the Profile is now `SET`.

**Sprints in the same example**: the bootstrap opened `Sprint 1` (end date asked) and created the parent task `US-001 · Project setup` with its subtasks. Before US-002 you typed `/sdd-idea Export bookings as CSV` (TASK-9, status `Backlog`). At the US-002 interview Claude asks *"Place in Sprint 1 (active) · Close Sprint 1 and open Sprint 2"*; if you close it, unfinished subtasks move to Sprint 2 and `ROADMAP.md` lists Sprint 1 as *Closed* with its frozen burndown.

---

## 🧱 The Project Profile
The kit prescribes no architecture, modeling approach or test order. Your bootstrap answers become the **Project Profile** (`CLAUDE.md` §2): language, frameworks, `architecture` (style, topology, element roles, package layout, dependency rules), `test_strategy` (order, types, layout, naming, coverage), `commands` (build, test, lint), error model, CI. Developers, verifiers and the architect obey it; the verifier checks `dependency_rules` on every global verification.

---

## 📏 Rules of the game
| Area | Rule |
|------|------|
| **Git** | one branch per user story `feature/US-NNN-<slug>`; **never merge to `main`, never push** unless you ask; subagents never commit; documents are saved to disk at once but stay uncommitted until the first `feat` commit; a cancelled user story is discarded |
| **Commits** | `feat(US-NNN)` at first global PASS · `fix(US-NNN): rework R<n>` · `docs(US-NNN): consolidate` · `chore(kit)` |
| **Quality gates** | dev ⇄ verifier max 3 iterations · a task is Done only on verifier PASS · the approved design is binding (a deviation is `BLOCKED` and comes back to you) |
| **Review budget** | per task ≤ ~400 LOC · ≤ ~10 files · 1 concern |
| **Documents** | `spec.md` (what and why) · `design.md` (how) · `tasks.md` (work and state), per user story and merged at the root |
| **Write-ahead** | write to disk first, then go on: state row and `ROADMAP.md` updated at every checkpoint |
| **Document budget** | plan (three files) ≤ ~2 pages · design round ≤ ~1 page · closure ≤ ~2 pages · other reports ≤ ~1 screen |
| **Reading time** | `⏱ Reading time: ~N min` on line 2 of every `.md` opened in the editor (`ceil(words / 200)`), recomputed at every revision |
| **Format** | every proposal is organised **Functional · Architectural · Technical**, followed by a table `file / class / method · full signature · abstract` |
| **IDs** | `US-NNN` · `FR-<US>-<n>` · `NFR-<US>-<n>` · `AC-<n>` · `ADR-NNNN` (`Proposed → Accepted → Superseded`) |
| **Backlog** | milestone `Sprint N` = sprint · parent task `US-NNN` = user story · subtask = task (with its own `-m`) · idea = status `Backlog` · statuses `Backlog → To Do → In Progress → In Review → Done` |
| **Generated docs** | `ROADMAP.md`, root `tasks.md`, `docs/sprints/*` are generated, never hand-edited; idea/sprint operations stay uncommitted until the next `feat` commit |

---

## 📁 Kit structure
```text
CLAUDE.md                      # rules, state machine, Project Profile, overrides
SETUP_PROMPT.md                # self-contained bundle to install/upgrade the kit (EN)
SETUP_PROMPT.it.md             # same bundle, Italian kit
README.md · README.it.md       # this file, in English and Italian
.github/workflows/release-setup.yml   # tag v* on main → GitHub Release with the two setup prompts (repo only)
.claude/
  agents/   sdd-explorer · sdd-architect · sdd-developer · sdd-verifier · sdd-doc-keeper
  skills/   sdd-bootstrap · sdd-interview · sdd-design-review (internal) · sdd-plan-proposal · sdd-userstory-init
            sdd-execute · sdd-closure · sdd-consolidate · sdd-idea · sdd-sprint · backlog-md · sdd-kit-evolve · sdd-setup-prompt
  kit/      VERSION · KIT_CHANGELOG.md · setup.mjs · build-setup-prompt.mjs
            scripts/sdd-roadmap.mjs      # generates ROADMAP.md, root tasks.md and docs/sprints/
            templates/{userstory,project}

# created in your project
ROADMAP.md                     # dashboard: resume point, statistics, burndown, gantt (generated)
spec.md · design.md            # merge of the approved user stories
tasks.md                       # tasks and changelog of every user story (generated)
docs/userstories/US-NNN-<slug>/   # spec.md · design.md · tasks.md · adr/
docs/adr/                      # accepted ADRs
docs/sprints/                  # S<N>.md (stories, tasks, burndown) · S<N>.csv, timeline.csv (history), generated
```

**Skills ↔ agents** (a skill is a procedure, an agent is a worker with limited tools):
```mermaid
flowchart LR
  subgraph Skills
    s1[sdd-bootstrap · sdd-interview]
    s2[sdd-design-review · internal]
    s3[sdd-plan-proposal]
    s4[sdd-userstory-init]
    s5[sdd-execute]
    s6[sdd-closure]
    s7[sdd-consolidate]
    s8[sdd-idea · sdd-sprint]
  end
  subgraph Agents
    a1[sdd-explorer<br/>read-only]
    a2[sdd-architect<br/>read-only]
    a3[sdd-developer<br/>writes code]
    a4[sdd-verifier<br/>never edits code]
    a5[sdd-doc-keeper<br/>writes docs]
  end
  s1 -.-> a1
  s1 --> a2
  s2 --> a2
  s3 --> a2
  s4 --> a5
  s5 --> a3
  s5 --> a4
  s7 --> a5
  s8 --> sc[sdd-roadmap.mjs<br/>generates ROADMAP.md · burndown · gantt]
  s5 -.-> sc
```

---

## ❓ FAQ
<details><summary><b>The file did not open in the editor.</b></summary>

Claude uses `code -r <file>`. If the `code` CLI is not on your PATH, it prints the path: open it manually and answer the question as usual.
</details>

<details><summary><b>The session was interrupted. How do I resume?</b></summary>

Open Claude Code on the user story's branch and say *"continue"*. Claude reads *Resume here* in `ROADMAP.md`, then the state row of the user story's `tasks.md`, and restarts from there: the first unanswered interview block, the plan waiting for approval, or the running tasks. State is saved on disk, not committed: a lost machine or a discarded working tree is not covered until the first `feat` commit.
</details>

<details><summary><b>Why does the branch appear before the interview?</b></summary>

Plan mode is read-only, so an interrupted interview would be lost. Claude uses it only to explore, then opens the branch and saves every block of answers. Until you approve the plan it writes documents only, never code.
</details>

<details><summary><b>Two branches conflict on `ROADMAP.md` or `tasks.md`.</b></summary>

They are generated: take either version and run `/sdd-sprint report`. In the `.csv` files under `docs/sprints/` keep the rows of both branches, in date order.
</details>

<details><summary><b>I rejected the plan. What now?</b></summary>

Describe the edits. They are applied literally, the reading time is recomputed and all the files are re-opened. There is no iteration cap. Design edits make the architect re-derive the affected tasks and ADR drafts, then the whole plan is re-opened.
</details>

<details><summary><b>I cancel a user story halfway.</b></summary>

Its documents are uncommitted: discard the branch and `docs/userstories/US-NNN-*`, then run `/sdd-sprint report` to refresh the ROADMAP. After the first `feat` commit, delete the branch yourself with `git branch -D`.
</details>

<details><summary><b>Can I change a rule for just my project?</b></summary>

Yes: say *"from now on …"* — it is recorded in `CLAUDE.md` §9 and survives upgrades. See [Maintain the kit](#-maintain-the-kit-in-this-repository) for the scopes.
</details>

<details><summary><b>A user story spans two sprints.</b></summary>

When you close a sprint, the parent task and its unfinished subtasks move to the next one; subtasks already `Done` stay in the closed sprint, so each sprint's burndown stays truthful. Close the sprint from the user story's branch if a user story is in flight (Backlog.md only reads the current working copy).
</details>

<details><summary><b>Why is `ROADMAP.md` not committed when I add an idea?</b></summary>

The kit never commits on `main`. Idea and sprint updates stay in the working tree and are included in the next user story's first `feat(US-NNN)` commit.
</details>

<details><summary><b>Upgrade says "equal or higher, stopped".</b></summary>

The project already has that kit version or newer. Check `.claude/kit/VERSION` against the header of `SETUP_PROMPT.md`.
</details>

---

## 🤝 Contributing
Kit changes go through `/sdd-kit-evolve` on a `kit/<slug>` branch · [Conventional Commits](https://www.conventionalcommits.org/) · merge to `main` only after tech lead approval · keep `SETUP_PROMPT.it.md` and `README.it.md` aligned.
