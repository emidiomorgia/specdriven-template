---
name: backlog-md
description: Conventions for managing sprints (milestones), ideas, changes (parent tasks) and tasks (subtasks) with the Backlog.md CLI (backlog/) in the SDD pipeline, including tracking of developer-verifier-tech lead dialogues in comments, verdicts in notes and the changelog in the final summary.
---

# Backlog.md · SDD conventions

**Always use the CLI** (`backlog ...`), never direct editing of the files in `backlog/`: the CLI keeps frontmatter and markers (`SECTION:*`, `AC:*`, `COMMENTS:*`) compatible with `backlog board`, `backlog browser` and the IDE plugins. Sole exception: the `statuses:` line of `backlog/config.yml` (the CLI refuses `config set statuses`), written by `.claude/kit/setup.mjs`.

## Mapping

| SDD | Backlog.md |
|-----|------------|
| Sprint | milestone `Sprint N` (`backlog/milestones/m-N - *.md`), optional `--due-date`; closed = `backlog milestone archive`. Lifecycle: skill `sdd-sprint` |
| Idea | task, status `Backlog`, label `idea`, no milestone, no parent. Skill `sdd-idea` |
| User story | **parent task** `US-NNN · <title>`, `-m "Sprint N"`, `-l us-NNN`, `--type feature`, `--ref docs/userstories/US-NNN-<slug>/tasks.md`; an idea converted in place keeps its ID |
| Breakdown row of `tasks.md` (task) | **subtask** `US-NNN · <title>` with `-p <parent> -m "Sprint N" -l us-NNN,<area>` (architectural area of the Profile) `--dep`. The milestone is **not** inherited from the parent: always pass `-m` |
| Type | `--type feature\|bug\|enhancement\|chore\|docs` (other values are rejected by Backlog.md 2.x; refactor and test tasks → `chore`) |
| AC | `--ac` (checked with `--check-ac N` by the verifier only) |
| Dialogue between agents | `--comment` with `--comment-author` |
| Verification outcomes | `--append-notes` (Implementation Notes) |
| Task changelog | `--final-summary` / `--append-final-summary` |
| Statuses | `Backlog → To Do → In Progress (dev) → In Review (verifier) → Done`; subtask Done set by the orchestrator on verifier PASS (the `Verification & closure` subtask only after the tech lead's final approval); verifier FAIL or rework → `In Progress`. Parent task: `In Progress` when Phase 5 starts, `Done` with the closure subtask (the CLI never updates it by itself) |
| Generated docs | `node .claude/kit/scripts/sdd-roadmap.mjs sync [--event "<label>"]`: `ROADMAP.md`, root `tasks.md`, `docs/sprints/S<N>.{md,csv}`, `docs/sprints/timeline.csv` (burndown unit = subtasks not Done). Run it at every checkpoint of CLAUDE.md §8; with `--event` after: idea add/edit/drop, user story opened (§B3), subtask Done, scope change, parent Done, sprint open/close. Orchestrator only |

## Message format (comments)

| Author | Prefix | Content |
|--------|--------|---------|
| `@sdd-developer` | `[DEV#i]` | `start` · `done: files=<…>; tests=<n pass/n fail>; note=<…>` |
| `@sdd-verifier` | `[VER#i] PASS\|FAIL` | findings `F1 [sev] file:line — expected/got` |
| `@tech-lead` | `[TL#R<n>]` | user-story-level feedback verbatim (rework round n) |
| `@sdd-orchestrator` | `[ORC]` | escalation, reopening, scope change |

User-story-level comments (`[TL#R<n>]`, `[ORC]`, the final verdict) go on the **parent task** (and, for rework, on the impacted subtasks).

Notes (append-only): `V#i · <date> · PASS|FAIL · build ✓ lint ✓ test 42/42 · AC 1,2 ✓ 3 ✗`.
Final Summary: `R<n>: + <added>; ~ <changed>; - <removed>` (one line per round).

## Commands

```bash
backlog milestone add "Sprint 1" --due-date 2026-12-27 --description "Sprint 1"
backlog task create "idea: room search" -s Backlog -l idea --priority High -d "..."                      # idea
backlog task edit TASK-7 -t "US-002 · Availability search" -s "To Do" -m "Sprint 1" --add-label us-002 --remove-label idea --type feature --add-ref docs/userstories/US-002-availability-search/tasks.md   # idea → user story
backlog task create "US-002 · Availability search" -m "Sprint 1" -l us-002 --type feature -d "..."    # user story without idea
backlog task create "US-002 · Scaffold" -p TASK-7 -m "Sprint 1" -l us-002,infra --type chore --priority high -d "..." --ac "..." --dep TASK-8   # subtask
backlog task edit TASK-7.1 -s "In Progress" --comment "[DEV#1] start" --comment-author "@sdd-developer"
backlog task edit TASK-7.1 -s "In Review" --append-final-summary "R0: + UserService.register" --comment "[DEV#1] done: ..." --comment-author "@sdd-developer"
backlog task edit TASK-7.1 --check-ac 1 --check-ac 2 --append-notes "V#1 · PASS · ..." --comment "[VER#1] PASS" --comment-author "@sdd-verifier"
backlog task edit TASK-7.1 -s Done --comment "[ORC] Done (verifier PASS)" --comment-author "@sdd-orchestrator"
backlog task edit TASK-7.2 -m "Sprint 2"                                                                    # carry-over
backlog task list --plain -l us-002        # the user story's parent + subtasks
backlog task list --plain -p TASK-7         # subtasks of a user story
backlog task list --plain -s Backlog        # idea backlog
backlog task TASK-7.1 --plain
```

## Multiline
- bash: `--comment $'line1\nline2'`
- PowerShell: string with real newlines (here-string `@'…'@` assigned to a variable).
- A literal `\n` is **not** converted.
- Isolated `---` lines are reserved in comments: do not use them.

## Viewing (tech lead)
`backlog board` (TUI, `Backlog` column included), `backlog browser` (web UI on :6420), `backlog task list --plain -m "Sprint N"`; progress, burndown, gantt and hourly detail: `ROADMAP.md`, `docs/sprints/S<N>.md`.
