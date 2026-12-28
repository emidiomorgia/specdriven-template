---
name: sdd-closure
description: SDD Phase 7. Writes the closure review in the user story's tasks.md and presents it to the tech lead (after the global verification PASS) for the tech lead's final verification, and collects approval or user story requests. Never merge into main.
---

# SDD · Closure

1. Fill in the *Closure review* section of `docs/userstories/US-NNN-<slug>/tasks.md` (structure: `.claude/kit/templates/userstory/tasks.md`) using real data: diff stat, test results, backlog, iterations, and the GLOBAL verifier's observations. Rework: overwrite the section, with its round R<n>. The section is a **review in the plan's format**: summary split **Functional · Architectural · Technical**, then the executed change set table (file / class / method · full signature · abstract of what was actually implemented, deviations flagged).
2. Respect the review document budget (CLAUDE.md §8: ≤ ~2 pages): the report covers the whole user story in one pass: the tech lead's only approval.
3. Update line 2 `⏱ Reading time: ~N min` (CLAUDE.md §8), set the state row to `Phase: 7 Closure`, `Status: In review`, `Next step: TL final verification R<n>`, `sync`, open the file in the editor (`code -r <file>`; fallback: path) and give only a 5-line verdict in chat. The section ends with the **TL final verification** checklist: the commands the tech lead can run (`commands.build`, `commands.test`, `commands.lint`, `git diff main...HEAD --stat`) and the points to check.
4. Close with `AskUserQuestion` (the updated `tasks.md` stays uncommitted until the next commit: rework `fix` or `docs` consolidate):
   - `Approve user story (Recommended)` → Phase 8 (`sdd-consolidate`).
   - `Request changes` → the tech lead describes the changes (via "Other" or in the next message), then `sdd-execute` §5 Rework with `R += 1`.
   - `Suspend` → state row `Status: On hold`, `Next step: resume closure review`, `sync`; no other action.
5. Set the `Verification & closure` subtask to `In Review` until the tech lead approves (the parent task stays `In Progress`).
6. **Do not merge or push.** After consolidation only suggest the merge command.
