---
name: sdd-consolidate
description: SDD Phase 8, after the tech lead approves the user story. Merges the user story's spec.md and design.md into the root spec.md and design.md, copies the ADRs, updates ROADMAP, root tasks.md and README, closes the backlog and commits on the feature branch.
---

# SDD · Consolidate

Delegable to `sdd-doc-keeper` with input `US-NNN-<slug>`.

State row first: `Phase: 8 Consolidate`, `Next step: merge into root docs`; `sync`. The targets below are independent: after an interruption, redo only the missing ones.

| Target | Action |
|--------|--------|
| `spec.md` (root) | Merge FRs, NFRs, ACs and business rules by functional area. Modified requirements are rewritten in place with the `(US-NNN)` tag; removed ones go in the `Deprecated` section. No duplication. The Decision Log stays in the user story. |
| `design.md` (root) | Merge what the user story changes in architecture, areas and main elements: rewrite the affected rows in place with the `(US-NNN)` tag, remove what no longer exists. It describes the **current** system: no change set, no history. Add the ADRs in force. |
| `docs/adr/` | Copy `adr/ADR-*.md` changing the status to `Accepted`. Superseded ADRs become `Superseded by ADR-XXXX`. Update the index `docs/adr/README.md`. On number collision (parallel branches), renumber and update the references. |
| `tasks.md` (root) | Generated: `sync` copies tasks and *Changelog* from the user story's `tasks.md`. Never edit it by hand. |
| `ROADMAP.md` | Generated: user story's state row → `Phase: 8 Consolidate`, `Status: Consolidated`, `Next step: merge to main (TL)`, then `sync`. |
| `README.md` | Update features, stack, quickstart and architecture if the user story touches them. Style of the template `templates/project/README.md`. |
| Backlog | `Verification & closure` subtask → `Done`, Final Summary `Approved by TL on YYYY-MM-DD, round R<n>`; **parent task** (the user story) → `Done` with the same note; then `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "US-NNN done"` (**last step before the commit**, so that ROADMAP and root `tasks.md` are final). |

Then:
1. `git add -A && git commit -m "docs(US-NNN): consolidate"`
2. Tell the tech lead the branch is ready, suggesting (without running them):
   `git switch main && git merge --no-ff feature/US-NNN-<slug>`
3. After the merge (at the next resume on `main`, if the branch turns out merged): state row → `Status: Merged`, `Next step: —`, then `sync`. On a merge conflict in `ROADMAP.md`, root `tasks.md` or `docs/sprints/S*.md`: take either side and run `sync`; in the `.csv` files keep the rows of both sides, in date order. This update goes into the next user story's commit. Milestones are sprints: they are closed with `/sdd-sprint close`, never per user story.
