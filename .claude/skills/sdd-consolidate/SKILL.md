---
name: sdd-consolidate
description: SDD Phase 8, after the tech lead approves the user story. Moves the user story's userstory-spec, ADRs and changelog into the general docs, updates ROADMAP and README, closes the backlog and commits on the feature branch.
---

# SDD · Consolidate

Delegable to `sdd-doc-keeper` with input `US-NNN-<slug>`.

| Target | Action |
|--------|--------|
| `docs/FUNCTIONAL_SPEC.md` | Merge FRs and ACs by functional area. Modified requirements are rewritten in place with the `(US-NNN)` tag; removed ones go in the `Deprecated` section. No duplication. |
| `docs/adr/` | Copy `adr/ADR-*.md` changing the status to `Accepted`. Superseded ADRs become `Superseded by ADR-XXXX`. Update the index `docs/adr/README.md`. On number collision (parallel branches), renumber and update the references. |
| `docs/CHANGELOG.md` | New entry at the top: `## [US-NNN] <title> — YYYY-MM-DD`, with Added/Changed/Fixed/Removed condensed from `changelog.md` (all rounds). |
| `docs/ROADMAP.md` | User story row → `✅ Approved · merge pending`; update the progress counter. |
| `README.md` | Update features, stack, quickstart and architecture if the user story touches them. Style of the template `templates/project/README.md`. |
| Backlog | `Verification & closure` subtask → `Done`, Final Summary `Approved by TL on YYYY-MM-DD, round R<n>`; **parent task** (the user story) → `Done` with the same note; then `node .claude/kit/scripts/sdd-sprints.mjs sync --event "US-NNN done"` (burndown, `SPRINTS.md`). |

Then:
1. `git add -A && git commit -m "docs(US-NNN): consolidate"`
2. Tell the tech lead the branch is ready, suggesting (without running them):
   `git switch main && git merge --no-ff feature/US-NNN-<slug>`
3. After the merge (at the next resume on `main`, if the branch turns out merged): ROADMAP → `🟢 Merged`. This update goes into the next user story's commit. Milestones are sprints: they are closed with `/sdd-sprint close`, never per user story.
