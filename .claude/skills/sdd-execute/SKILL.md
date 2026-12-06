---
name: sdd-execute
description: SDD Phase 4 (and rework 5b). Development orchestration through parallel waves of sdd-developer, verification loop with sdd-verifier, immediate tech lead review of each task as it passes, all tracked on backlog.md, then global verification and commit of the change on the feature branch.
---

# SDD · Execute ⇄ Verify

## 0. Preconditions
Branch `feature/CHG-NNN-*` active, change folder present, backlog tasks created. In rework: `R = n` (round), feedback already recorded (§5).

## 1. Wave planning
From plan §7 build the task DAG. A dependency is satisfied only when the task it points to is **TL-approved** (Done). A wave is a set of tasks with satisfied dependencies **and** disjoint file sets. The `Verification & closure` task always stays outside the waves.
Scheduling is continuous: as soon as a task is TL-approved, launch every task that becomes ready (disjoint file sets from those running); tasks with no pending dependency never wait for unrelated reviews.

## 2. Wave loop
For each set of ready tasks, **in a single message** launch one `Agent(subagent_type: "sdd-developer")` per task. Minimal prompt:
```
TASK: TASK-x · CHG: CHG-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <exclusive list>
PLAN ROWS: <relevant rows of the change set table>
AC: <AC-n...>
FINDINGS TO RESOLVE: <only for i > 1, from [VER#i-1] or [TL#T<k>]>
```
When each developer returns, launch `sdd-verifier` on the same task (verifiers of different tasks run in parallel).
- `PASS` → task review by the tech lead, **immediately** (§2b), without waiting for the rest of the wave.
- `BLOCKED: design` from the developer → show the element and the proposal to the tech lead with `AskUserQuestion` (`Keep approved design (Recommended)` · `Accept proposal` · `Other`); an accepted change updates plan §5–§6 with a `## Rev` section and restarts the developer.
- `FAIL` → `i += 1` and restart the developer with the findings. If `i > 3`, stop: `AskUserQuestion` to the tech lead with the remaining findings and the options (accept the technical debt, change approach, reduce scope).
- `OVERSIZE` from the developer, or a review budget finding from the verifier → `AskUserQuestion` to the tech lead: `Split the task (Recommended)` (mini change set with the new tasks `CHG-NNN · <task> · <part>`, plan §7 updated with a `## Rev` section) · `Motivated exception` (recorded in plan §7) · `Reduce scope`.

The orchestrator does not modify code: it always delegates to the developers.

## 2b. Task review (tech lead)
1. Fill `.claude/kit/templates/report/task-review.md` with real data (backlog notes, `git diff --numstat -- <file set>`, untracked files) and show it in chat. Respect the review document budget (CLAUDE.md §8: one screen); details stay on the backlog task.
2. `AskUserQuestion`: `Approve task (Recommended)` · `Request changes (describe in Other)`.
3. Approve → `backlog task edit <ID> -s Done --comment "[TL#T<k>] approved" --comment-author "@tech-lead"`, then schedule the tasks that became ready (§1).
4. Request changes → `backlog task edit <ID> -s "In Progress" --comment "[TL#T<k>] <feedback verbatim>" --comment-author "@tech-lead"`; restart the developer with the feedback as findings (`ITER += 1`), then verifier, then review again with `k += 1`. A feedback that changes the approved design updates plan §5–§6 with a `## Rev` section first. No iteration cap on TL rounds.

## 3. Global verification
With all tasks TL-approved, `sdd-verifier` in `GLOBAL` mode on the `Verification & closure` task:
- The Profile's `commands.build`, `commands.lint` and `commands.test` (full suite).
- FR → AC → test matrix.
- Conformity: `git diff --stat main...HEAD` plus untracked files compared with the change set table (missing or extra files, diverging signatures).
- `architecture.dependency_rules` respected; ADRs respected.

`FAIL` outcome → create or reopen the affected tasks and go back to §2.

## 4. Phase closure
1. Fill in `docs/changes/<CHG>/changelog.md` (Added, Changed, Fixed, Removed plus the Verification table), section `R0` or `R<n>`.
2. Commit:
   - R0: `git add -A && git commit -m "feat(CHG-NNN): <title>"`
   - rework: `git commit -m "fix(CHG-NNN): rework R<n> <summary>"`
3. Move on to the `sdd-closure` skill.

## 5. Rework (Phase 5b)
1. Record the feedback: `backlog task edit <closure-task> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Copy the same comment onto the impacted tasks.
2. Classify the feedback:
   - **In-scope fix**: reopen the existing tasks (`-s "To Do"`).
   - **Scope delta**: show a mini change set (same table as the plan) and ask for confirmation with `AskUserQuestion`, then create the new tasks `CHG-NNN · R<n> · <task>` with label `rework`, each within the review budget of CLAUDE.md §7.
3. Update `change-spec.md`, `plan.md` and the ADRs with a `## Rev R<n>` section (deltas only), then restart from §1.
