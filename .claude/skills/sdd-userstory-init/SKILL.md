---
name: sdd-userstory-init
description: Two parts. §A (right after the intake of SDD Phases 2-3 and ExitPlanMode, before the interview) opens the user story - US-ID, feature branch, docs/userstories folder with spec.md, design.md and tasks.md, ROADMAP. §B (end of Phase 4, right after plan approval) marks the user story Approved, applies the sprint choice, creates the parent task and subtasks on backlog.md and updates the ROADMAP.
---

# SDD · User story init

## A. Open user story (after the intake, right after `ExitPlanMode`, **before the interview**)

### A1. US-ID
```bash
ls docs/userstories | grep -oE '^US-[0-9]{3}' ; git branch --list 'feature/US-*'
```
`NNN = max + 1` (001 if empty). Kebab-case slug of at most 5 words, from the request.

### A1b. Idea and sprint (recorded now, applied in §B2)
1. **Idea**: if the user story started from an idea (`sdd-interview`), note its task ID. Otherwise there is none.
2. **Sprint**: skill `sdd-sprint` §3: `AskUserQuestion` `Place in Sprint N (active) (Recommended)` · `Close Sprint N and open Sprint N+1`; no active sprint (new project) → `Open Sprint 1`. Nothing is changed on the backlog yet: a cancelled user story must leave it untouched.

### A2. Branch
- The working tree must be clean, **except** uncommitted idea capture, sprint docs and generated docs (`backlog/`, `ROADMAP.md`, root `tasks.md`, `docs/sprints/`, a state row moved to `Merged`; CLAUDE.md §5); if anything else is dirty, stop and ask the tech lead.
- If the repo has no commits: kit commit `chore: bootstrap sdd kit` on `main`.
- `git switch main && git switch -c feature/US-NNN-<slug>`. If the tech lead indicated another base, use that.

### A3. The three files
Create all of them **now**, from `.claude/kit/templates/userstory/`, in `docs/userstories/US-NNN-<slug>/`:

| File | Written at opening | Filled later |
|------|--------------------|--------------|
| `tasks.md` | title, state row (`Phase` 2 Bootstrap or 3 Interview, `Status: Draft`, `Sprint` and `Idea` of A1b, `Next step: interview: block F`), branch, `Plan approved: no` | breakdown and risks (Phase 4), changelog (Phase 6), closure review (Phase 7) |
| `spec.md` | title, goal and area from the request, facts found by the intake as `(to confirm)` notes | Decision Log block by block (Phases 2–3), FR/NFR/AC, TL summary |
| `design.md` | title | architecture, change set, test plan (design draft), ADR links (Phase 4) |

Remove the example rows of the templates; an empty section keeps its heading with `_To be written in Phase <n>._`.
Then `node .claude/kit/scripts/sdd-roadmap.mjs sync`: from this moment `ROADMAP.md` shows the user story and its next step. Go back to the calling skill and run the interview.

After every update: recompute the `⏱ Reading time` line (CLAUDE.md §8). Open the files in the editor (`code -r <file>`; if unavailable, give the path) once at opening and again at the approval points.
No commit: drafts stay uncommitted until the first `feat(US-NNN)` (CLAUDE.md §5). If the user story is cancelled, discard branch and folder, then `sync`.

## B. Approve (end of Phase 4, plan **approved**)

### B1. Docs (first, before touching the backlog)
- `tasks.md`: `Status: Approved`, `Plan approved: YYYY-MM-DD (P<k>)`, `Next step: create backlog tasks (sdd-userstory-init §B2)`; content of the three files **verbatim**, no rewrites. `sync`.
- `spec.md`: Decision Log row `Design | approved with plan P<k> | TL | <n elements, m tests>`.
- ADR: the drafts `adr/ADR-NNNN-<slug>.md` already exist (written by `sdd-plan-proposal`, status `Proposed`); numbering `NNNN = max(docs/adr/ADR-*, docs/userstories/*/adr/ADR-*) + 1` is applied when they are drafted. Here only check that no number collides.

### B2. Backlog (skills `backlog-md`, `sdd-sprint`, `sdd-idea`)
Resumed after an interruption? First `backlog task list --plain -l us-NNN`: create only what is missing.
1. **Sprint**: apply the decision of A1b with `sdd-sprint` (open Sprint 1 / open `Sprint N+1` and carry over / nothing if the active sprint is kept).
2. **Parent task = the user story**:
   - from an idea: convert it in place, keeping its ID: `backlog task edit <TASK-I> -t "US-NNN · <title>" -s "To Do" -m "Sprint N" --add-label us-NNN --remove-label idea --type feature -d "<1-line goal> · docs/userstories/US-NNN-<slug>/" --add-ref docs/userstories/US-NNN-<slug>/tasks.md`;
   - without idea: `backlog task create "US-NNN · <title>" -m "Sprint N" -l us-NNN --type feature -d "<1-line goal> · docs/userstories/US-NNN-<slug>/" --ref docs/userstories/US-NNN-<slug>/tasks.md`.
3. **One subtask** for each row of the `tasks.md` breakdown, in topological order (`-m` is mandatory: the milestone is not inherited):
   ```bash
   backlog task create "US-NNN · <task>" -p <parent-ID> -m "Sprint N" -l us-NNN,<area> --type <feature|bug|enhancement|chore|docs> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · est. size: <LOC>/<files>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/userstories/US-NNN-<slug>/tasks.md
   ```
4. Final subtask `US-NNN · Verification & closure` with `--dep` on all the other subtasks. It collects the global verification, the tech lead's feedback and the rework rounds.
5. Record the actual IDs (`TASK-x.y`) in the breakdown table and the parent's in the state row.

### B3. ROADMAP
State row `Next step: wave 1: <TASK-x.y, …>`, then `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "US-NNN opened (+<k> tasks)"`: burndown, gantt and statistics now include the user story.

### B4. No commit here
The user story's first commit happens at the global PASS (Phase 6), so as to minimize commits.
