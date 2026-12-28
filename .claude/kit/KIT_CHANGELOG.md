# SDD Kit — Changelog

## v1.2.1 — 2026-12-29
### Added
- `ROADMAP.md`: hourly detail under the gantt (subtasks of the last 24 hours of work: chart and table with start, end and duration in local time, from the Backlog.md `workflow_history`).
- Burndown: `start` point on the x-axis, fixed line colors (ideal blue, actual orange) and a legend below the chart.
### Changed
- Burndown ideal line: the scope of the first planning (first snapshot with total > 0) spread linearly over the sprint; the actual line starts from the same scope and the y-axis follows the snapshot totals.
## v1.1.0 — 2026-12-28
> Contains format changes: existing projects must apply **Migration**.
### Added
- One document standard, `spec.md` · `design.md` · `tasks.md`, both in every user story folder and in the project root (merge of the user stories).
- `ROADMAP.md` in the root, generated: resume point, statistics panel, burndown, gantt, user stories, sprints, ideas. Gantt dates from the append-only `docs/sprints/timeline.csv`.
- **Write-ahead** rule (CLAUDE.md §8): state row in the user story's `tasks.md`, saved with the ROADMAP at every checkpoint, and a resume procedure for each phase, interrupted interviews and waves included.
### Changed
- Plan mode covers the intake only: branch, the three files and the ROADMAP are created before the interview, and every block of answers is saved as it arrives. No code before the plan is approved.
- The single approval gate (Phase 4) covers `spec.md`, `design.md`, `tasks.md` and the ADR drafts together. Changelog and closure review are sections of `tasks.md`.
- `sdd-sprints.mjs` → `sdd-roadmap.mjs`: atomic writes, never overwrites files it did not generate.
- Backlog.md 2.x compatibility: `backlog init` flags in `setup.mjs`, valid `--type` values in the skills.
### Removed
- Templates `plan.md`, `userstory-spec.md`, `changelog.md`, `closure-report.md`, `FUNCTIONAL_SPEC.md`, `CHANGELOG.md`, `ROADMAP.md`; generated file `SPRINTS.md`.
### Migration
| Case | Action |
|------|--------|
| `docs/FUNCTIONAL_SPEC.md` | `git mv` to the root `spec.md`, replacing the empty one created by setup |
| root `design.md` | fill in from the §2 Profile and the `Accepted` ADRs |
| `docs/ROADMAP.md`, `SPRINTS.md` | replaced by the generated `ROADMAP.md`: delete after TL confirmation (rows with no backlog task and no folder are shown to the TL first) |
| `docs/CHANGELOG.md` | kept as history, no longer updated |
| User story in flight | split its files verbatim: `userstory-spec.md` + plan §0–§3, §9 → `spec.md` · plan §4–§6 → `design.md` · plan metadata (state row), §7–§8, `changelog.md`, `closure-report.md` → `tasks.md`; then delete the old files |
| Closed user stories | untouched: the script reads their status from Backlog.md |
| References in `README.md`, §9 | update the paths |
| Profile | no change |

## v1.0.0 — 2026-12-14
### Added
- First public release of the Spec-Driven Development kit for Claude Code, stack- and architecture-agnostic.
- Pipeline (CLAUDE.md §3): kit setup → bootstrap → user story interview → plan (single approval gate) → execute ⇄ verify → closure → rework → consolidate.
- Skills: `sdd-bootstrap`, `sdd-interview`, `sdd-design-review`, `sdd-userstory-init`, `sdd-plan-proposal`, `sdd-execute`, `sdd-closure`, `sdd-consolidate`, `sdd-idea`, `sdd-sprint`, `sdd-kit-evolve`, `sdd-setup-prompt`, `backlog-md`.
- Agents: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Templates: user story (spec, plan, changelog, ADR), project docs, closure report.
- Backlog.md integration: sprints as milestones, idea backlog, 1 user story = 1 parent task with subtasks; generated `SPRINTS.md` and `docs/sprints/S<N>.md` with burndown and progress charts (`.claude/kit/scripts/sdd-sprints.mjs`).
- Quality gates: independent verification, dev ⇄ verifier loop limit, per-task review budget, review document budget and reading time.
- Self-contained setup bundle `SETUP_PROMPT.md` (install and upgrade, Profile and Overrides preserved) and Italian variant `SETUP_PROMPT.it.md`.
- Repository release workflow `.github/workflows/release-setup.yml`: a `v*` tag on `main` publishes a GitHub Release with the two setup prompts as assets.
