---
name: sdd-closure
description: SDD Phase 5. Presents the change's closure report to the tech lead (after the global verification PASS) for the tech lead's final verification, and collects approval or change requests. Never merge into main.
---

# SDD · Closure

1. Fill in the report from `.claude/kit/templates/report/closure-report.md` using real data: diff stat, test results, backlog, iterations, and the GLOBAL verifier's observations. The report is a **review in the plan's format**: summary split **Functional · Architectural · Technical**, then the executed change table (file / class / method · full signature · abstract of what was actually implemented, deviations flagged).
2. Respect the review document budget (CLAUDE.md §8: ≤ ~2 pages): the report covers the whole change in one pass: the tech lead's only approval.
3. Show it **in chat** (no file needed: the persistent trace lives in `changelog.md` and in the backlog). It ends with the **TL final verification** checklist: the commands the tech lead can run (`commands.build`, `commands.test`, `commands.lint`, `git diff main...HEAD --stat`) and the points to check.
4. Close with `AskUserQuestion`:
   - `Approve change (Recommended)` → Phase 6 (`sdd-consolidate`).
   - `Request changes` → the tech lead describes the changes (via "Other" or in the next message), then `sdd-execute` §5 Rework with `R += 1`.
   - `Suspend` → ROADMAP `⏸ On hold`, no other action.
5. Set the `Verification & closure` task to `In Review` until the tech lead approves.
6. **Do not merge or push.** After consolidation only suggest the merge command.
