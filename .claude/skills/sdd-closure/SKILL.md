---
name: sdd-closure
description: SDD Phase 5. Presents the change's closure report to the tech lead (after the global verification PASS) and collects approval or change requests. Never merge into main.
---

# SDD · Closure

1. Fill in the report from `.claude/kit/templates/report/closure-report.md` using real data: diff stat, test results, backlog, iterations.
2. Show it **in chat** (no file needed: the persistent trace lives in `changelog.md` and in the backlog).
3. Close with `AskUserQuestion`:
   - `Approve change (Recommended)` → Phase 6 (`sdd-consolidate`).
   - `Request changes` → the tech lead describes the changes (via "Other" or in the next message), then `sdd-execute` §5 Rework with `R += 1`.
   - `Suspend` → ROADMAP `⏸ On hold`, no other action.
4. Set the `Verification & closure` task to `In Review` until the tech lead approves.
5. **Do not merge or push.** After consolidation only suggest the merge command.
