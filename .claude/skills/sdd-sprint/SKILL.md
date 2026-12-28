---
name: sdd-sprint
description: Sprint lifecycle on Backlog.md milestones (milestone `Sprint N` = sprint). Open, close with automatic carry-over of unfinished stories and tasks, status, and regeneration of ROADMAP.md and the per-sprint burndown docs. Command /sdd-sprint; also called by sdd-userstory-init.
argument-hint: "[status | open | close | report]"
---

# SDD · Sprint

Model: milestone `Sprint N` (optional `--due-date`) = sprint · parent task `US-NNN · …` = user story · subtask = task. Unit of the burndown: **subtasks not Done**. The active sprint is the non-archived milestone titled `Sprint N` (at most one).

## Commands
| Command | Action |
|---------|--------|
| `status` (default) | active sprint, due date, stories/tasks done/total, link to `docs/sprints/S<N>.md` |
| `report` | `node .claude/kit/scripts/sdd-roadmap.mjs sync` (regenerates `ROADMAP.md`, root `tasks.md`, `docs/sprints/`) |
| `open` | §1 |
| `close` | §2 |

## 1. Open
1. `N = max(Sprint numbers, active and archived) + 1` (`1` on a new project).
2. `AskUserQuestion`: end date `YYYY-MM-DD` (`No end date` allowed: the burndown then has no ideal line).
3. `backlog milestone add "Sprint N" [--due-date <date>] --description "Sprint N"`.
4. `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "open"`.

## 2. Close (+ open the next sprint)
Preconditions: an active sprint exists. Tasks are read from the current working copy: when a user story is in flight, run it **on that user story's branch** (Backlog.md does not see tasks that exist only on other branches). Show the tech lead the list to be carried over before applying.
Order matters (the csv rows):
1. `sync --event "close"`: final row of the closing sprint (while it is still the only sprint).
2. Open `Sprint N+1` as in §1 steps 1–3 (no sync yet).
3. **Automatic carry-over**: every task of Sprint N whose status is not `Done`, parents and subtasks alike: `backlog task edit <ID> -m "Sprint N+1"`. `Done` tasks stay in Sprint N.
4. `backlog milestone archive "Sprint N"`.
5. `sync --event "carry-over in: <k> subtasks"`: first row of Sprint N+1 (`total` = carried subtasks).
6. No commit by itself (CLAUDE.md §5): files go into the next `feat`/`fix` commit.

## 3. Placement of a new user story (called by `sdd-userstory-init` §A)
`AskUserQuestion`: `Place in Sprint N (active) (Recommended)` · `Close Sprint N and open Sprint N+1` (carry-over of unfinished work, then the new user story goes in N+1). No active sprint → open one (§1). The choice is recorded in the state row of `tasks.md` and **applied** at `sdd-userstory-init` §B2.

## Rules
- A sprint holds subtasks by their **own** milestone: every subtask is created with `-m "Sprint N"` (Backlog.md does not inherit it from the parent).
- Burndown history exists only in `docs/sprints/S<N>.csv` and the gantt dates only in `docs/sprints/timeline.csv` (Backlog.md stores no completion date); never edit or delete the csv files by hand.
- Burndown chart: the x-axis opens with a `start` point; the ideal line (blue) spreads the scope of the first planning (first snapshot with total > 0) linearly up to the end date and does not move when the scope changes; the actual line is orange; legend below the chart.
- Hourly detail (`ROADMAP.md`, under the gantt): subtasks of the last 24 hours of work, with start, end and duration in local time, read from the Backlog.md `workflow_history`.
- Generated files: `ROADMAP.md` (dashboard, sprint index, idea backlog), root `tasks.md`, `docs/sprints/S<N>.md` (stories/tasks tree, burndown), `docs/sprints/S<N>.csv` (append-only snapshots). Closed sprints are frozen.
