# SDD Kit — Changelog

## v3.0.1 — 2026-12-14
### Added
- Repository release workflow `.github/workflows/release-setup.yml` (kit repo only, not part of the bundle): pushing a `v*` tag on `main` publishes a GitHub Release whose assets are `SETUP_PROMPT.md` (EN) and `SETUP_PROMPT.it.md` (IT) only. It fails if the tag is not on `main` or if `SETUP_PROMPT.md` is stale.
- README (EN+IT): kit structure lists the workflow; release checklist gains the tag step.

## v3.0.0 — 2026-12-14
### Changed
- **"Change" → "user story"** everywhere (the unit of work is the parent task of a sprint, split into tasks). Not published before: no migration path from `CHG-*`.

| Old | New |
|-----|-----|
| change · change request · Change interview | user story · user story request · User story interview |
| `CHG-NNN` · `FR-<CHG>-<n>` | `US-NNN` · `FR-<US>-<n>` |
| `feature/CHG-NNN-<slug>` | `feature/US-NNN-<slug>` |
| `docs/changes/CHG-NNN-<slug>/` · `change-spec.md` | `docs/userstories/US-NNN-<slug>/` · `userstory-spec.md` |
| skill `sdd-change-init` · `templates/change/` | skill `sdd-userstory-init` · `templates/userstory/` |
| label `chg-nnn` · task `CHG-NNN · <title>` · commits `feat(CHG-NNN)` | label `us-nnn` · task `US-NNN · <title>` · commits `feat(US-NNN)` |

  "Change set" (the file/class/method design table) keeps its name.
### Added
- **Sprint progress charts** (`sdd-sprints.mjs`): a Mermaid pie (tasks Done vs Open) and a bar chart by status, next to the burndown in `docs/sprints/S<N>.md` (closed sprint: Done vs Carried over) and repeated for the active sprint in `SPRINTS.md`.
- README (EN+IT): section "Backlog.md compatibility and tracking pages" (native `backlog/` data, `SPRINTS.md`, `docs/sprints/S<N>.md`, `docs/ROADMAP.md`, `backlog board|browser`); progress charts in the sprint example.

## v2.3.0 — 2026-12-13
### Changed
- **Single approval gate before execution.** The interview (Phases 2–3) no longer ends with an approval: it writes the drafts (recap, Decision Log, proposed design in plan §5–§6, `change-spec.md`) and hands over to Phase 4, where the complete `plan.md` (design, tasks, ADR drafts, risks) is approved once (round P<k>). Rounds D<k> removed.
- The design becomes binding at plan approval (was: at the design gate). A design edit at the gate makes `sdd-architect` re-derive the affected tasks and ADR drafts; the whole plan is re-opened.
- Design tables over ~60 lines go to an appendix file linked from the plan (CLAUDE.md §8); per-area design rounds removed.
- Touched: CLAUDE.md §3 (draft-on-branch, rows 2–4, resume), §4/§8; skills `sdd-interview`, `sdd-bootstrap`, `sdd-design-review`, `sdd-plan-proposal`, `sdd-change-init`; agent `sdd-architect`; plan template (§5/§6 headings, Decision Log row); READMEs.
### Migration
- In-flight change on a feature branch with `Status: Draft` and §5–§6 already written: resume at Phase 4 (`sdd-plan-proposal`); no artifact rewrite needed. Decision Log row `approved round D<k>` stays valid as history.
## v2.2.0 — 2026-12-13
### Added
- **Sprint model on Backlog.md**: milestone `Sprint N` = sprint · parent task `CHG-NNN · <title>` = change (user story) · subtasks = plan tasks. Subtasks carry their own `-m "Sprint N"` (Backlog.md does not inherit it).
- **Idea backlog**: tasks in status `Backlog` (label `idea`, no milestone). New skill `sdd-idea` (`/sdd-idea`: add, list, prio, move, drop). Phase 3 starts from a new request or from an idea, which is converted in place into the change's parent task (`sdd-change-init` §B2).
- New skill `sdd-sprint` (`/sdd-sprint`: status, open, close, report). Placement question at every new change: active sprint, or close it and open the next; closing carries every non-Done parent task and subtask to the new sprint and archives the old milestone. Sprint 1 is opened at CHG-001.
- **Generated sprint docs** via `.claude/kit/scripts/sdd-sprints.mjs` (`sync [--event]`): `SPRINTS.md` (root: idea backlog + sprint index), `docs/sprints/S<N>.md` (stories/tasks tree + mermaid burndown, also for the running sprint, frozen when closed), `docs/sprints/S<N>.csv` (append-only snapshots on every state change; burndown unit = subtasks not Done).
- Plan template metadata: `Sprint`, `Idea`, `Parent task`.
### Changed
- Backlog statuses: `Backlog → To Do → In Progress → In Review → Done` (`setup.mjs` writes `backlog/config.yml` `statuses:`, the only direct edit of `backlog/` allowed, the CLI refuses it).
- `sdd-change-init` §A1b records idea and sprint decision; §B2 applies them and creates parent + subtasks (no milestone per change any more). `sdd-execute`, `sdd-closure`, `sdd-consolidate`: parent task status (`In Progress` at Phase 5, `Done` at consolidation), `[TL#R<n>]` on the parent, burndown snapshot on every subtask Done.
- Resume filters by label `chg-NNN`. ROADMAP column `Milestone` → `Sprint`.
- CLAUDE.md §5: idea capture and sprint operations stay uncommitted until the next `feat` commit and do not count as a dirty tree at `sdd-change-init` §A. §8: generated sprint docs exempt from the reading-time line.
### Migration
- Projects with one milestone per change: existing milestones are not converted automatically; open `Sprint 1` with `/sdd-sprint open` and create new changes under it. Old `CHG-*` milestones can stay or be archived by hand.

## v2.1.0 — 2026-12-13
### Added
- Phase model renumbered **1–8**: 1 Kit setup · 2 Bootstrap · 3 Change interview · 4 Plan · 5 Execute · 6 Verify · 7 Closure (7b Rework) · 8 Consolidate. Manual command per phase documented in the README.
- Reading time on **every** `.md` opened in the editor, also informational ones: ADR drafts and `changelog.md` (templates updated).
- Plan phase may open with an optional interview on task definition; ADR drafts are written and opened with the plan.
### Changed
- The branch is no longer created at the start of Phase 1: interview (bootstrap or change) runs in plan mode (read-only); at close `ExitPlanMode` → `sdd-change-init` §A opens branch, folder and drafts → files opened in the editor for approval (rounds D<k>).
- Interview order **Functional → Technical → Architectural** (was F → A → T); the recap keeps the axes Functional · Architectural · Technical.
- Design review is now an internal step of `sdd-interview` / `sdd-bootstrap` (no manual command): design tables are approved together with the recap in `plan.md`.
- Bootstrap = CHG-001 project setup only; the first feature is CHG-002. Intake (`sdd-explorer`) is no longer a phase of its own: it opens Phases 2–3.
- `sdd-change-init` §B: ADR files already exist as drafts; §B marks the plan `Approved`, creates backlog and ROADMAP.
- README (EN/IT) rewritten: pipeline graph, full cycle by prompt and by manual commands, install, upgrade and kit maintenance guides.

## v2.0.0 — 2026-12-13
### Added
- Draft-on-branch: the feature branch and the draft `plan.md` / `change-spec.md` exist from the start of Phase 1 (`sdd-change-init` §A). Every approval point (F/A/T recap, design rounds, plan, closure report) is a `.md` file **opened in the editor** and approved with `AskUserQuestion`; chat carries only a short verdict.
- Reading time: every `.md` submitted for approval carries `⏱ Reading time: ~N min` on line 2 (`ceil(words/200)`), recomputed at every revision (CLAUDE.md §8, templates).
- Closure report is a file: `docs/changes/CHG-*/closure-report.md`, rewritten at each rework round.
### Changed
- Plan mode covers Phase 0 only and ends with `ExitPlanMode` (it just unlocks writes); `ExitPlanMode` no longer approves the plan.
- `sdd-change-init` split in §A Open change (Phase 1) and §B Approve (Phase 3: plan status, ADR files, backlog, ROADMAP). Plan template status `Draft → Approved`.
- Resume rule reads the plan status (`Draft`/`Approved`). Bootstrap (CHG-001) follows the same loop: Profile and recap live in its `plan.md`.

## v1.6.0 — 2026-12-12
### Added
- Functional · Architectural · Technical (F/A/T) format for every tech lead touchpoint: interview recap (`sdd-interview`, `sdd-bootstrap`), plan §0 TL summary, closure review. Each is followed by a file / class / method table with full signature and abstract.
- Plan review loop `P<k>` (`sdd-plan-proposal`): plan not approved → edits applied literally → whole plan shown again, until approved.
- Independent verification rule (CLAUDE.md §7, `sdd-execute`, `sdd-verifier`): the developer never verifies; GLOBAL verifier also returns F/A/T observations.
### Changed
- Closure report is now a F/A/T **closure review** with the executed change set table (`Class / Method — signature · abstract`); budget ~1.5 → ~2 pages (~100 lines). Rework re-presents it in the same format.
- Plan template: new `§0 TL summary`; stale per-task TL review wording removed.

## v1.5.1 — 2026-12-09
### Changed
- CLAUDE.md §1: explicit working relationship (tech lead coordinates, the assistant is the senior developer under their direction) and the rule that every summary, report or review is human readable.
- CLAUDE.md §8: review budget extended to any other summary or report to the tech lead (≤ ~1 screen, ~40 lines).

## v1.5.0 — 2026-12-09
### Changed
- Single tech lead approval of the change, at the end (Phase 5 closure), as before v1.4.0: a task is Done on verifier PASS, set by the orchestrator; dependent tasks start when their dependencies are Done.
- Phase 1b design review and the plan approval are unchanged.
- Closure report: no TL task reviews columns; it covers the whole change.
### Removed
- Per-task TL task review (`sdd-execute` §2b), template `templates/report/task-review.md`, comment prefix `[TL#T<k>]`, the task review card in the §8 budget table.

## v1.4.0 — 2026-12-07
### Added
- Skill `sdd-design-review` (Phase 1b): the tech lead decides the design — class/method names, parameters, return types, architectural placement, test classes and test methods — on a draft by `sdd-architect`; full tables, free-text edits, loop until accepted. The approved design is binding.
- Per-task **TL task review** (`sdd-execute` §2b): each task is shown to the tech lead as soon as the verifier passes it; Done only after TL approval; dependents start only after their dependencies are approved. Template `templates/report/task-review.md`; comment prefix `[TL#T<k>]`.
- CLAUDE.md §1 **No assumptions** rule; §8 **Review document budget** (plan ≤ ~2 pages, design ≤ ~1 page per round, task review ≤ 1 screen, closure report ≤ ~1.5 pages), overridable in §9.
- Closure report: TL task reviews summary and **TL final verification** checklist.
- SETUP_PROMPT upgrade: Profile migration step driven by `### Migration` sections of this changelog.
### Changed
- The kit is architecture- and process-agnostic: no prescribed style, modeling approach or test order. All of them are tech lead answers recorded in the Profile.
- `sdd-bootstrap`: detailed setup interview Functional → Architecture → Technical, no cap on rounds, options generated from the stack, brownfield inferences only as `(Detected)` options, Profile confirmed before writing; `FUNCTIONAL_SPEC.md` seeded at setup.
- `sdd-interview`: every section asked for every change; known facts become `(Confirm: <source>)` options; N/A only if confirmed; Decision Log sources `TL` / `TL-confirmed`.
- `sdd-plan-proposal`: §5–§6 are the approved design verbatim; test plan always mandatory.
- `sdd-architect`: drafts the design in Phase 1b; placement from `architecture.element_roles` / `package_layout`; neutral split strategies.
- `sdd-developer`: design deviations → `BLOCKED: design`; follows `test_strategy.order`.
- `sdd-verifier`: checks conformity to the approved design (incl. test classes/methods); PASS leaves the task `In Review` for the tech lead.
- Plan template: `Placement (area / role)` column; test plan with test class and test method. Backlog labels and explorer context map use architectural *areas*.
### Removed
- Profile keys `ddd`, `tdd`, top-level `architecture` string and `dependency_rules`; the `assumption` source in the Decision Log; every built-in reference to specific architectural styles or methodologies.
### Migration
- Profile: `architecture: <style>` → `architecture.style`; top-level `dependency_rules` → `architecture.dependency_rules`.
- Profile: `tdd: true` → `test_strategy.order: test-first`; `tdd: false` → ask the tech lead (`test-after` or `none`).
- Profile: `ddd: <value>` → `architecture.modeling` (ask the tech lead to confirm the wording); `test` → `test_strategy.{framework, types}`; `coverage_target` → `test_strategy.coverage_target`.
- Profile: new keys with no source (`architecture.topology`, `element_roles`, `package_layout`, `test_strategy.layout`, `test_strategy.naming`, `libraries`) → ask the tech lead.

## v1.3.0 — 2026-12-01
### Changed
- Localization: the kit is now written in English. The bundle is published in two variants: `SETUP_PROMPT.md` (English kit) and `SETUP_PROMPT.it.md` (Italian kit, maintained as a translation; not produced by the generator).
- `docs_language` default in the Profile template is now `en`; the closure task is named `Verification & closure`.

## v1.2.0 — 2026-11-29
### Added
- CLAUDE.md §7: per-task **Review budget** (default ≤ ~400 LOC added+deleted tests included, ≤ ~10 files, 1 concern; lockfiles/generated/snapshots excluded), override via §9.
- Closure report template: "Review guide (per task)" table with file set, actual vs estimated size and diff command per task.
- Developer: `OVERSIZE` outcome (estimate exceeded >25% or budget broken) with split proposal.
### Changed
- Plan template §7: columns `Concern` and `Est. size (LOC / files)`, budget exceptions row.
- `sdd-architect`: the ≤ ~300 LOC limit becomes the review budget of §7, with split strategies.
- `sdd-plan-proposal`: rule and checklist item on the review budget.
- `sdd-change-init`: concern and estimated size in the backlog task description.
- `sdd-verifier`: check 6 measuring size on the file set (`git diff --numstat`); undeclared overrun → `major` finding; size in the verdict notes.
- `sdd-execute`: `OVERSIZE` handling (split, motivated exception, scope reduction); rework tasks within budget.

## v1.1.0 — 2026-11-29
### Added
- Skill `sdd-kit-evolve`: ongoing pipeline modification, with scope classification (kit, override, one-off), tabular delta, semver bump and hot reload on the active change.
- Skill and command `/sdd-setup-prompt [--check]`: regeneration and verification of SETUP_PROMPT.md.
- `VERSION`, `KIT_CHANGELOG.md`.
- Generator: manifest with hashes, validation of skill and agent references in CLAUDE.md, deterministic output, `--check` mode.
- SETUP_PROMPT: **upgrade** mode (preserves §2 Profile and §9 Override, branch `kit/upgrade-vX.Y.Z`).
### Changed
- CLAUDE.md: §0 distinguishes override from kit evolution; §5 adds `kit/*` branch and `chore(kit)` commit; new §10 Pipeline evolution.

## v1.0.0 — 2026-11-29
### Added
- SDD pipeline: intake → interview → plan → change init → execute ⇄ verify → closure → consolidate.
- Agents: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Change, project and report templates; Backlog.md integration (1 milestone per change).
