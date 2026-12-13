---
name: sdd-userstory-init
description: Two parts. §A (end of the interview, SDD Phases 2-3, right after ExitPlanMode) opens the user story - US-ID, feature branch, docs/userstories folder, draft plan and userstory-spec. §B (end of Phase 4, right after plan approval) marks the plan Approved, applies the sprint choice, creates the parent task and subtasks on backlog.md and updates the ROADMAP.
---

# SDD · User story init

## A. Open user story (end of the interview in Phases 2–3, right after `ExitPlanMode`; no approval here, hand-off to Phase 4)

### A1. US-ID
```bash
ls docs/userstories | grep -oE '^US-[0-9]{3}' ; git branch --list 'feature/US-*'
```
`NNN = max + 1` (001 if empty). Kebab-case slug of at most 5 words, from the request.

### A1b. Idea and sprint (recorded now, applied in §B2)
1. **Idea**: if the interview started from an idea (`sdd-interview`), note its task ID. Otherwise there is none.
2. **Sprint**: skill `sdd-sprint` §3: `AskUserQuestion` `Place in Sprint N (active) (Recommended)` · `Close Sprint N and open Sprint N+1`; no active sprint (new project) → `Open Sprint 1`. Nothing is changed on the backlog yet: a cancelled user story must leave it untouched.

### A2. Branch
- The working tree must be clean, **except** uncommitted idea capture and sprint docs (`backlog/`, `SPRINTS.md`, `docs/sprints/`, CLAUDE.md §5); if anything else is dirty, stop and ask the tech lead.
- If the repo has no commits: kit commit `chore: bootstrap sdd kit` on `main`.
- `git switch main && git switch -c feature/US-NNN-<slug>`. If the tech lead indicated another base, use that.

### A3. Draft docs (delegable to `sdd-doc-keeper`)
`docs/userstories/US-NNN-<slug>/`:

| File | Template | State |
|------|----------|-------|
| `plan.md` | `templates/userstory/plan.md` | metadata `Status: Draft`, `Sprint` (decision of A1b) and `Idea` (task ID or `—`); §0–§3 (recap, Decision Log) and §5–§6 (design) written at hand-off, edited per round P<k>; §4/§7–§9 added at plan proposal (Phase 4) |
| `userstory-spec.md` | `templates/userstory/userstory-spec.md` | FR/NFR/AC written at hand-off, refined with the plan |

After every update: recompute the `⏱ Reading time` line (CLAUDE.md §8) and open the file in the editor (`code -r <file>`; if unavailable, give the path).
No commit: drafts stay uncommitted until the first `feat(US-NNN)` (CLAUDE.md §5). If the user story is cancelled, discard branch and folder.

## B. Approve (end of Phase 4, plan **approved**)

### B1. Docs
- `plan.md`: `Status: Approved`, approval date; content **verbatim**, no rewrites.
- ADR: the drafts `adr/ADR-NNNN-<slug>.md` already exist (written by `sdd-plan-proposal`, status `Proposed`); numbering `NNNN = max(docs/adr/ADR-*, docs/userstories/*/adr/ADR-*) + 1` is applied when they are drafted. Here only check that no number collides.
- `changelog.md` from `templates/userstory/changelog.md`, empty sections, filled in Phase 6 (with `⏱ Reading time`).

### B2. Backlog (skills `backlog-md`, `sdd-sprint`, `sdd-idea`)
1. **Sprint**: apply the decision of A1b with `sdd-sprint` (open Sprint 1 / open `Sprint N+1` and carry over / nothing if the active sprint is kept).
2. **Parent task = the user story**:
   - from an idea: convert it in place, keeping its ID: `backlog task edit <TASK-I> -t "US-NNN · <title>" -s "To Do" -m "Sprint N" --add-label us-NNN --remove-label idea --type feature -d "<1-line goal> · docs/userstories/US-NNN-<slug>/" --add-ref docs/userstories/US-NNN-<slug>/plan.md`;
   - without idea: `backlog task create "US-NNN · <title>" -m "Sprint N" -l us-NNN --type feature -d "<1-line goal> · docs/userstories/US-NNN-<slug>/" --ref docs/userstories/US-NNN-<slug>/plan.md`.
3. **One subtask** for each row of plan §7, in topological order (`-m` is mandatory: the milestone is not inherited):
   ```bash
   backlog task create "US-NNN · <task>" -p <parent-ID> -m "Sprint N" -l us-NNN,<area> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · est. size: <LOC>/<files>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/userstories/US-NNN-<slug>/plan.md
   ```
4. Final subtask `US-NNN · Verification & closure` with `--dep` on all the other subtasks. It collects the global verification, the tech lead's feedback and the rework rounds.
5. Record the actual IDs (`TASK-x`, subtasks `TASK-x.y`) in the plan (§7 table) and the parent's in the metadata.
6. `node .claude/kit/scripts/sdd-sprints.mjs sync --event "US-NNN opened (+<k> tasks)"`.

### B3. ROADMAP
In `docs/ROADMAP.md` add or update the user story's row with status `🔵 In progress`.

### B4. No commit here
The user story's first commit happens at the global PASS (Phase 6), so as to minimize commits.
