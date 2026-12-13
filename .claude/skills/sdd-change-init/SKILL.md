---
name: sdd-change-init
description: Two parts. §A (start of SDD Phase 1) opens the change - CHG-ID, feature branch, docs/changes folder, draft plan and change-spec. §B (Phase 3, right after plan approval) creates the ADR files, the milestone and the backlog.md tasks and updates the ROADMAP.
---

# SDD · Change init

## A. Open change (start of Phase 1, right after `ExitPlanMode` of Phase 0)

### A1. CHG-ID
```bash
ls docs/changes | grep -oE '^CHG-[0-9]{3}' ; git branch --list 'feature/CHG-*'
```
`NNN = max + 1` (001 if empty). Kebab-case slug of at most 5 words, from the request.

### A2. Branch
- The working tree must be clean; if it is not, stop and ask the tech lead.
- If the repo has no commits: kit commit `chore: bootstrap sdd kit` on `main`.
- `git switch main && git switch -c feature/CHG-NNN-<slug>`. If the tech lead indicated another base, use that.

### A3. Draft docs (delegable to `sdd-doc-keeper`)
`docs/changes/CHG-NNN-<slug>/`:

| File | Template | State |
|------|----------|-------|
| `plan.md` | `templates/change/plan.md` | metadata `Status: Draft`; sections filled progressively: §0–§3 after the interview recap, §5–§6 per design round, §4/§7–§9 at plan proposal |
| `change-spec.md` | `templates/change/change-spec.md` | FR/NFR/AC drafted after the interview, refined with the plan |

After every update: recompute the `⏱ Reading time` line (CLAUDE.md §8) and open the file in the editor (`code -r <file>`; if unavailable, give the path).
No commit: drafts stay uncommitted until the first `feat(CHG-NNN)` (CLAUDE.md §5). If the change is cancelled, discard branch and folder.

## B. Approve (Phase 3, plan **approved**)

### B1. Docs
- `plan.md`: `Status: Approved`, approval date; content **verbatim**, no rewrites.
- ADR: `NNNN = max(docs/adr/ADR-*, docs/changes/*/adr/ADR-*) + 1`; `adr/ADR-NNNN-<slug>.md` from `templates/change/adr.md`, one per architectural decision (plan §4), status `Proposed`.
- `changelog.md` from `templates/change/changelog.md`, empty sections, filled in Phase 4.

### B2. Backlog (skill `backlog-md`)
1. `backlog milestone add "CHG-NNN <title>" --description "<1-line goal> · docs/changes/CHG-NNN-<slug>/"`
2. One task for each row of plan §7, in topological order:
   ```bash
   backlog task create "CHG-NNN · <task>" -m "CHG-NNN <title>" -l chg-NNN,<area> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · est. size: <LOC>/<files>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/changes/CHG-NNN-<slug>/plan.md
   ```
3. Final task `CHG-NNN · Verification & closure` with `--dep` on all the other tasks. It collects the global verification, the tech lead's feedback and the rework rounds.
4. Record the actual `TASK-x` IDs in the plan (§7 table).

### B3. ROADMAP
In `docs/ROADMAP.md` add or update the change's row with status `🔵 In progress`.

### B4. No commit here
The change's first commit happens at the global PASS (Phase 4), so as to minimize commits.
