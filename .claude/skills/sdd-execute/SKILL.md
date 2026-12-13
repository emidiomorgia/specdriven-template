---
name: sdd-execute
description: SDD Phases 5-6 (and rework 7b). Development orchestration through parallel waves of sdd-developer, verification loop with sdd-verifier, each task closed on verifier PASS, all tracked on backlog.md, then global verification and commit of the user story on the feature branch.
---

# SDD · Execute ⇄ Verify

## 0. Preconditions
Branch `feature/US-NNN-*` active, user story folder present, parent task and subtasks created. In R0 set the **parent task** `In Progress` (`backlog task edit <parent> -s "In Progress" --comment "[ORC] Phase 5 start" --comment-author "@sdd-orchestrator"`). In rework: `R = n` (round), feedback already recorded (§5).

## 1. Wave planning
From plan §7 build the task DAG (nodes = the user story's subtasks; the parent is not a node). A dependency is satisfied only when the task it points to is **Done** (verifier PASS). A wave is a set of tasks with satisfied dependencies **and** disjoint file sets. The `Verification & closure` task always stays outside the waves.
Scheduling is continuous: as soon as a task is Done, launch every task that becomes ready (disjoint file sets from those running).

## 2. Wave loop
For each set of ready tasks, **in a single message** launch one `Agent(subagent_type: "sdd-developer")` per task. Minimal prompt:
```
TASK: TASK-x · US: US-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <exclusive list>
PLAN ROWS: <relevant rows of the change set table>
AC: <AC-n...>
FINDINGS TO RESOLVE: <only for i > 1, from [VER#i-1]>
```
When each developer returns, launch `sdd-verifier` on the same task (verifiers of different tasks run in parallel). The verifier is always a **separate agent call** from the developer's: the developer never verifies its own work, and the verifier never edits code.
- `PASS` → the orchestrator sets the subtask `Done` (`backlog task edit <ID> -s Done`), runs `node .claude/kit/scripts/sdd-sprints.mjs sync --event "<ID> done"` (burndown snapshot) and schedules the tasks that became ready (§1). No tech lead review at this stage.
- `BLOCKED: design` from the developer → show the element and the proposal to the tech lead with `AskUserQuestion` (`Keep approved design (Recommended)` · `Accept proposal` · `Other`); an accepted deviation updates plan §5–§6 with a `## Rev` section and restarts the developer.
- `FAIL` → `i += 1` and restart the developer with the findings. If `i > 3`, stop: `AskUserQuestion` to the tech lead with the remaining findings and the options (accept the technical debt, change approach, reduce scope).
- `OVERSIZE` from the developer, or a review budget finding from the verifier → `AskUserQuestion` to the tech lead: `Split the task (Recommended)` (mini change set with the new subtasks `US-NNN · <task> · <part>`, created with `-p <parent> -m "Sprint N"`, plan §7 updated with a `## Rev` section, `sync --event "scope +<k>"`) · `Motivated exception` (recorded in plan §7) · `Reduce scope`.

The orchestrator does not modify code: it always delegates to the developers.

## 3. Global verification
With all tasks Done, `sdd-verifier` in `GLOBAL` mode on the `Verification & closure` task:
- The Profile's `commands.build`, `commands.lint` and `commands.test` (full suite).
- FR → AC → test matrix.
- Conformity: `git diff --stat main...HEAD` plus untracked files compared with the change set table (missing or extra files, diverging signatures).
- `architecture.dependency_rules` respected; ADRs respected.

`FAIL` outcome → create or reopen the affected tasks and go back to §2.

## 4. Phase closure
1. Fill in `docs/userstories/<US>/changelog.md` (Added, Changed, Fixed, Removed plus the Verification table), section `R0` or `R<n>`; update its `⏱ Reading time` line and open it in the editor (information only).
2. Commit:
   - R0: `git add -A && git commit -m "feat(US-NNN): <title>"`
   - rework: `git commit -m "fix(US-NNN): rework R<n> <summary>"`
3. Move on to the `sdd-closure` skill.

## 5. Rework (Phase 7b)
1. Record the feedback on the **parent task** (and the `Verification & closure` subtask): `backlog task edit <parent> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Copy the same comment onto the impacted subtasks and set the parent back to `In Progress`.
2. Classify the feedback:
   - **In-scope fix**: reopen the existing subtasks (`-s "To Do"`; `sync --event "rework R<n>"`).
   - **Scope delta**: show a mini change set (same table as the plan) and ask for confirmation with `AskUserQuestion`, then create the new subtasks `US-NNN · R<n> · <task>` (`-p <parent> -m "Sprint N"`, label `rework`), each within the review budget of CLAUDE.md §7; `sync --event "scope +<k> (rework R<n>)"`. If the sprint has been closed meanwhile, the user story was carried over: use its current sprint.
3. Update `userstory-spec.md`, `plan.md` and the ADRs with a `## Rev R<n>` section (deltas only), then restart from §1. At the end of the round, `sdd-closure` rewrites `closure-report.md` (R<n>) in the same F/A/T format, updates the reading time and re-opens it.
