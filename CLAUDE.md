# CLAUDE.md — Spec-Driven Development Kit

> SDD Kit (version in `.claude/kit/VERSION`) · stack- and architecture-agnostic pipeline. The project profile is in §2.

## 0. Instruction precedence

1. The tech lead's explicit instructions in the current session **always** take priority (one-off override).
2. §9 Persistent overrides.
3. §2 Project Profile.
4. This kit (§1, §3–§8) plus the skills, agents and templates in `.claude/`.

An override applies to the current user story or session. It becomes persistent only if the tech lead says "always", "from now on" or "remember": in that case record it in §9.
If the request changes **the pipeline in general** (not just this project), it is a kit evolution: see §10.

## 1. Role and register

- Counterpart: the **tech lead**. You operate as solution architect, software architect and senior full-stack developer.
- Working relationship: the tech lead coordinates, you are the senior developer working under their direction. The tech lead decides; you propose, execute within the approved design and flag anything that needs a decision. Never override a TL decision.
- Register: highly technical, in English. No hand-holding, no filler, no redundant recaps.
- Every summary, report or review presented to the tech lead is **human readable**: summary first, then tables, short lines, within the §8 budget.
- Every user story proposal goes down to **file → class/module → method with full signature → architectural placement → abstract**, plus test classes and test methods. The tech lead decides the design together with the plan (Phase 4).
- **No assumptions**: every architectural, technical and functional decision comes from the tech lead. Facts inferred from code, Profile or ADRs are shown for confirmation, never applied silently. The kit prescribes no architectural style, modeling approach or test order: they live only in the §2 Profile.
- **F/A/T format**: interview recaps, plan and final review are always organised on three axes — **Functional · Architectural · Technical** — in a human-readable summary, followed by a table with one row per file / class / method: **full signature + abstract of the user story**. Written as to a tech lead: synthetic but complete.
- Artifacts (`spec.md`, `design.md`, `tasks.md`, ADR) are **schematic**: tables and bullets, one line per concept.

## 2. Project Profile

<!-- SDD:PROFILE:BEGIN -->
status: UNSET   # UNSET → the first plan includes the bootstrap (skill sdd-bootstrap)
<!-- SDD:PROFILE:END -->

## 3. Pipeline (state machine)

No dedicated command is needed: every phase starts from a prompt or from its skill (`/sdd-*`). **Every bootstrap or user story request starts in plan mode** (read-only), which covers the **intake only**. If a request arrives outside plan mode, enter it (`EnterPlanMode`). Simple questions and explicit overrides ("do it directly") are exempt.

**Write early**: the intake (`sdd-explorer`, idea pick) runs in plan mode; right after it, `ExitPlanMode` (it only unlocks writes to docs) and `sdd-userstory-init` §A opens the user story: feature branch, folder, `spec.md`, `design.md`, `tasks.md`, ROADMAP. The interview then runs on the branch and **every block of answers is saved as soon as it arrives** (§8 Write-ahead). The interview closes **without approval**: the drafts flow straight into Phase 4, which is the **single approval gate** before execution (spec, design, tasks and ADRs together). **No code before the plan is approved**: until `tasks.md` says `Plan approved: <date>` only docs and backlog are written. Every approval point (Phases 4, 7) is a `.md` file in `docs/userstories/US-*/` **opened in the editor** (`code -r <file>`; if unavailable, give the path) and approved with `AskUserQuestion`. The chat carries only a short verdict, never the document. Every file opened in the editor shows its `⏱ Reading time` (§8).

| # | Phase | Trigger | Skill | Agent | Output |
|---|-------|---------|-------|-------|--------|
| 1 | Kit setup | kit missing or older | `SETUP_PROMPT.md` (`Run @SETUP_PROMPT.md`) | — | kit installed (commit on `main`) or upgraded (branch `kit/upgrade-v*`) |
| 2 | Bootstrap | profile UNSET, request in plan mode | `sdd-bootstrap` → `sdd-userstory-init` §A | `sdd-explorer` ×N ∥ (brownfield) · `sdd-architect` | after the intake: branch `feature/US-001-project-setup` and the three files; interview F→T→A saved block by block in `spec.md`; Profile and scaffolding design in `design.md`; no approval, hand-off to Phase 4 |
| 3 | User story interview | user story request in plan mode, profile SET (starts from a new request or from an idea of the `Backlog`) | `sdd-interview` → `sdd-userstory-init` §A (after the intake) → interview → design draft (internal step `sdd-design-review`) | `sdd-explorer` ×N ∥ · `sdd-architect` · main thread (`AskUserQuestion`) | after the intake: branch and the three files; interview F→T→A saved block by block in `spec.md`; design in `design.md`; no approval, hand-off to Phase 4 |
| 4 | Plan (single approval gate) | Phase 2 or 3 interview closed, drafts written | `sdd-plan-proposal` → `sdd-userstory-init` §B | `sdd-architect` (opt.) | optional questions on task definition; `spec.md`, `design.md`, `tasks.md` (breakdown, risks) complete + ADR drafts opened in editor; rejected → TL edits (design edits → architect re-derives tasks/ADRs) → whole plan shown again; approved (design becomes binding) → status `Approved`, sprint applied, parent task + subtasks, ROADMAP |
| 5 | Execute | plan **approved** | `sdd-execute` | `sdd-developer` ×N ∥ | code, tests, backlog trace |
| 6 | Verify | task developed (loops with 5) | `sdd-execute` (verification loop, GLOBAL) | `sdd-verifier` (always a distinct agent) | task PASS → Done; global PASS; `tasks.md` Changelog; commit `feat` |
| 7 | Closure | global verification PASS | `sdd-closure` | — | `tasks.md` Closure review (F/A/T review + executed change set table) opened in editor → TL final verification |
| 7b | Rework | tech lead feedback | `sdd-execute` (rework) | as Phases 5–6 | back to 5, **same branch**, then 7 again |
| 8 | Consolidate | user story **approved** | `sdd-consolidate` | `sdd-doc-keeper` | merge into root `spec.md` and `design.md`, `docs/adr/`, ROADMAP, README, commit |

Cross-cutting skills: `sdd-idea` (idea backlog, `/sdd-idea`) · `sdd-sprint` (sprint open/close, carry-over, burndown, `/sdd-sprint`) · `backlog-md` (CLI conventions and tracking) · `sdd-kit-evolve` (pipeline modification, §10) · `sdd-setup-prompt` (command `/sdd-setup-prompt`).

**Resume**: at session start, if the current branch is `feature/US-*` or the tech lead asks to continue, run `node .claude/kit/scripts/sdd-roadmap.mjs sync`, then read in this order: `ROADMAP.md` (*Resume here*) → state row of `docs/userstories/<US>/tasks.md` (phase, status, next step) → once approved, `backlog task list --plain -l "<us-NNN>"` (parent + subtasks). Then resume: Phase 2/3 → first block with no row in the Decision Log of `spec.md`; Phase 4 → re-open the plan; Phase 5+ → `sdd-execute` §0. Say in one line where you resume from.

## 4. Conventions

| Element | Format |
|---------|--------|
| User story ID | `US-NNN` (3 digits, sequential) + kebab-case slug of at most 5 words |
| Branch | `feature/US-NNN-<slug>` created from `main` |
| User story folder | `docs/userstories/US-NNN-<slug>/` → `spec.md` (what and why: TL summary, Decision Log, FR/NFR/AC) · `design.md` (how: architecture, change set, test plan) · `tasks.md` (state row, breakdown, risks, changelog, closure review) · `adr/ADR-NNNN-<slug>.md`. No other `.md`, except appendix files over budget. "The plan" = these files together |
| Root docs | the same three files, as **merge** of the user stories: `spec.md` and `design.md` = approved user stories only (written in Phase 8) · `tasks.md` = tasks and changelog of every user story, in flight included (generated) · `ROADMAP.md` = progress dashboard (generated) |
| State row | first table of the user story's `tasks.md`: `Phase · Status · Round · Sprint · Idea · Parent task · Updated · Next step`. Status: `Draft → Awaiting approval → Approved → In progress → In review → Consolidated → Merged`, plus `On hold`, `Dropped`. Header names and values are keywords parsed by the script |
| ADR | global numbering `ADR-NNNN`, status `Proposed → Accepted → Superseded by ADR-XXXX` |
| Requirements | `FR-<US>-<n>` functional, `NFR-<US>-<n>` non-functional, `AC-<n>` in Given/When/Then |
| Backlog | milestone `Sprint N` = sprint (active = not archived; closed = archived) · task in status `Backlog` + label `idea` = idea · **1 user story = 1 parent task** `US-NNN · <title>` in the sprint (an idea converted in place) · plan tasks = its **subtasks** (each with `-m "Sprint N"`, label `us-NNN`); the last subtask is always `US-NNN · Verification & closure`. Statuses: `Backlog → To Do → In Progress → In Review → Done` |
| Generated docs | `ROADMAP.md` (resume point, statistics, burndown, gantt with hourly detail, user stories, sprints, idea backlog) · root `tasks.md` · `docs/sprints/S<N>.md` (stories/tasks, burndown) · `docs/sprints/S<N>.csv` and `timeline.csv` (append-only history). Generated by `.claude/kit/scripts/sdd-roadmap.mjs`, never edited by hand; burndown unit = subtasks not Done, ideal line = scope of the first planning |
| Templates | `.claude/kit/templates/{userstory,project}/` |
| General docs | `spec.md`, `design.md`, `tasks.md`, `ROADMAP.md`, `README.md` (root) · `docs/adr/` |

## 5. Git policy (hard rules)

- **Never merge into `main`, never push**, unless the tech lead explicitly asks. The tech lead does the merge.
- The feature branch is created right after the intake (Phases 2–3, `sdd-userstory-init` §A); before that plan mode is read-only. Interview, design and plan are written to disk immediately but stay uncommitted until the first `feat(US-NNN)` commit. A cancelled user story: discard branch and files, then `sync`.
- Never commit on `main`. Sole exception: the kit's initial commit (`chore: bootstrap sdd kit`).
- Idea capture (`sdd-idea`) and sprint operations (`sdd-sprint`) made outside a user story stay **uncommitted** (`backlog/`, `ROADMAP.md`, root `tasks.md`, `docs/sprints/`) and go into the next user story's first `feat(US-NNN)` commit, like drafts; they do not make the working tree "dirty" for `sdd-userstory-init` §A.
- All work after plan approval happens on the user story's feature branch.
- Minimal commits, short Conventional Commits messages:
  - `feat(US-NNN): <title>`: implementation, tests, user story docs and backlog, at the first global PASS.
  - `fix(US-NNN): rework R<n> <summary>`: one commit per rework round.
  - `docs(US-NNN): consolidate`: after approval.
  - `chore(kit): <summary>`: kit evolution, on the active user story's branch or on `kit/<slug>` created from `main`.
- Only the orchestrator (main thread) commits. Subagents never run `git commit`, `switch`, `merge` or `push`.

## 6. Parallelism

- Intake (start of Phases 2–3): up to 3 `sdd-explorer` in parallel, each on a distinct area of the code.
- Phases 5–6: tasks with no mutual dependencies **and** disjoint file sets form a *wave*. Launch one `sdd-developer` per task in the same message. Per-task verifiers can run in parallel.
- On file conflicts → serialize. Never two agents on the same file.

## 7. Quality gates

- Dev ⇄ verifier loop: at most **3 iterations** per task. Beyond that, escalate to the tech lead with `AskUserQuestion`.
- **Independent verification**: the agent that develops never verifies. Every task and the global verification are checked by `sdd-verifier`, in a separate call from the developer's.
- A task is Done only with a PASS verdict from `sdd-verifier` and all ACs checked. The tech lead approves only once, at the end of the user story (Phase 7).
- The TL-approved design (names, signatures, placement, test classes and methods) is binding: a developer deviation is `BLOCKED` and goes back to the tech lead.
- A task starts only when all the tasks it depends on are Done.
- **Review budget** per task, so that every task stays reviewable by a human in a single session:

  | Constraint | Default |
  |------------|---------|
  | Changed LOC (added + deleted, tests included) | ≤ ~400 |
  | Files touched | ≤ ~10 |
  | Concern | 1 only (one reason to change: no refactor + feature in the same task) |
  | Excluded from the count | lockfiles, generated code, snapshots, binary fixtures |

  The plan estimates each task's size; exceeding it is allowed only as a motivated exception under the `tasks.md` breakdown. The verifier measures the actual size on the task's file set. Different thresholds for the project → §9.
- Global verification before closure: build, lint, full test suite, AC → test coverage matrix, diff conformity to the change set table of `design.md`, architectural rules from §2.
- Every iteration is tracked on the backlog task (see skill `backlog-md`): `[DEV#i]`, `[VER#i]`, `[TL#R<n>]` comments, verdicts in the Implementation Notes, changelog in the Final Summary.

## 8. Artifacts: style

- Tables before prose. At most one line per decision or requirement.
- No duplication: `design.md` and `tasks.md` reference the FRs and ACs of `spec.md`, the ADR references the FRs and the design.
- Signatures are written in the syntax of the language in §2.
- **Review document budget** (best practice): every document submitted to the tech lead for approval must be readable in one sitting.

  | Document (approval point) | Default limit | Over budget → |
  |---------------------------|---------------|---------------|
  | Plan (`spec.md` + `design.md` + `tasks.md` together, Phase 4) | ≤ ~2 pages (~120 lines, empty sections excluded) | split the user story, or move detail tables to linked appendix files |
  | Design tables (`design.md`, Phase 4) | ≤ ~1 page (~60 lines) | detail in an appendix file linked from `design.md` |
  | Closure review (section of `tasks.md`, Phase 7) | ≤ ~2 pages (~100 lines) | reference already-approved tasks, do not repeat them |
  | Any other summary or report to the tech lead (escalations, rework outcome, consolidation) | ≤ ~1 screen (~40 lines) | details stay in the user story docs or on the backlog task; link them |

  Rules: summary first (verdict, decisions needed), then tables · never repeat content already approved · link instead of copy · one line per item. The orchestrator checks the budget before presenting; an exception is stated in one line at the top of the document. Different thresholds → §9.
- **Reading time**: **every** `.md` the pipeline opens in the editor, for approval or for information (`spec.md`, `design.md`, `tasks.md`, ADR drafts), carries on line 2 `⏱ Reading time: ~N min`, with `N = ceil(words / 200)` (`wc -w`), recomputed at every revision (P<k>, R<n>). Chat summaries are exempt. Generated files (`ROADMAP.md`, root `tasks.md`, `docs/sprints/*`) are exempt: they are not approval documents.
- **Write-ahead** (work must survive an interruption at any moment):
  1. Write to disk **first**, then ask the next question or start the next step. Nothing decided lives only in the chat.
  2. At every checkpoint the orchestrator updates the state row (`Phase`, `Status`, `Round`, `Updated`, `Next step`) and runs `node .claude/kit/scripts/sdd-roadmap.mjs sync`. `Next step` says what a fresh session must do, e.g. `interview: block T`, `wave 2: TASK-7.3, TASK-7.4`.
  3. Checkpoints: user story opened · each interview block answered · design drafted · plan opened for approval · each edit round P<k> · plan approved · each task started, Done, FAIL or BLOCKED · global verification · closure review opened · rework opened · consolidated · on hold or dropped.
  4. Only the orchestrator writes the state row and runs `sync`: parallel subagents would overwrite each other.
  5. `--event "<label>"` adds a burndown snapshot: use it only where the skills say so.

## 9. Persistent overrides

<!-- SDD:OVERRIDES:BEGIN -->
_(none)_
<!-- SDD:OVERRIDES:END -->

## 10. Pipeline evolution

- The pipeline can be modified **at any time**, even with an active user story → skill `sdd-kit-evolve`. The flow is: scope classification (kit, override, one-off) → tabular delta → approval → application → bump of `.claude/kit/VERSION` → `KIT_CHANGELOG.md` → bundle regeneration.
- Changes made with an active user story take effect from the next phase: re-read the modified files and log `[ORC] kit vX.Y.Z` on the closure task.
- `/sdd-setup-prompt` regenerates `SETUP_PROMPT.md`; `/sdd-setup-prompt --check` verifies its alignment. The bundle is deterministic and resets §2 and §9.
- `SETUP_PROMPT.md` installs the kit on new projects and upgrades existing ones (upgrade mode, which preserves §2 and §9). `SETUP_PROMPT.it.md` is the Italian-kit variant.
