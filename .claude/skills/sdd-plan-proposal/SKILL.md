---
name: sdd-plan-proposal
description: SDD Phase 4. Completes the draft `plan.md` on the feature branch and submits it to the tech lead, opened in the editor, embedding the TL-approved design (files, classes, methods, signatures, placement, test classes and methods), with the parallelizable task breakdown, within the review document budget.
---

# SDD · Plan proposal

## Input
Context map (intake), Decision Log and **TL-approved design** (Phases 2–3, `sdd-interview` / `sdd-bootstrap`), §2 Profile and current ADRs. For non-trivial changes delegate the draft of ADRs, task breakdown and risks to `sdd-architect`, passing it all the input. You validate and refine.

## Optional interview
If the task definition needs decisions the Decision Log does not cover (wave order, feature flags, rollout, ADR alternatives, task split), ask them with `AskUserQuestion` first; otherwise go straight to the files.

## Rules
- Write the proposed ADRs as drafts `docs/changes/CHG-NNN-<slug>/adr/ADR-NNNN-<slug>.md` (`templates/change/adr.md`, status `Proposed`, numbering per `sdd-change-init` §B1), each with `⏱ Reading time`, and open them with the plan.
- The plan is addressed to the tech lead: technical, dense, no introductory prose.
- The plan opens with **§0 TL summary**: three blocks **Functional · Architectural · Technical**, human readable, ≤ ~5 lines each (what changes and why, from the Decision Log). §5 follows with one row per file / class / method: full signature and abstract of the change.
- §5 change set and §6 test plan are the TL-approved design **verbatim**: no renaming, no new signatures, no moved placement. Anything missing from the design (e.g. a file needed by the breakdown) reopens `sdd-design-review` for that element.
- The test plan is always mandatory: test file, test class and test method for each AC.
- The breakdown's tasks (they become the change's **subtasks**, the change itself being the parent task in the sprint) must have disjoint file sets within the same wave.
- Every task respects the **review budget** of CLAUDE.md §7 (or §9) and declares concern and estimated size; exceptions must be motivated under the plan's §7 table.
- The plan respects the **review document budget** of CLAUDE.md §8 (≤ ~2 pages): over budget → propose splitting the change, or move detail tables to appendix files linked from the plan.
- The CHG-ID is the one assigned at `sdd-change-init` §A.
- Structure: `.claude/kit/templates/change/plan.md`. The plan **is** the change's `plan.md` (already on the branch, `Status: Draft`): approval only flips the status, **no rewrites**.
- Line 2 carries `⏱ Reading time: ~N min` (CLAUDE.md §8), recomputed at every round.

## Review loop (round P<k>)
1. Update the reading time, open `plan.md` in the editor, give a short verdict in chat and ask `AskUserQuestion` (`Approve plan` · `Edit (describe in Other)`).
2. Approved → `sdd-change-init` §B (plan `Approved`, backlog, ROADMAP), then Phase 5.
3. Not approved → the tech lead describes the edits; apply them **literally** (tracing any design change through `sdd-design-review`), then re-open the **whole updated plan** and ask again. No iteration cap. Execution never starts before approval.

## Checklist before asking for approval
- [ ] Every Decision Log row has source `TL` or `TL-confirmed`.
- [ ] §5 and §6 match the TL-approved design exactly (or `Design: N/A` confirmed).
- [ ] Every FR has at least one AC; every AC is covered by at least one test method (or motivated N/A).
- [ ] Every change set row respects the Profile's `architecture.dependency_rules`.
- [ ] The proposed ADRs have alternatives and consequences.
- [ ] Waves have no file overlaps.
- [ ] Every task is within the review budget (LOC, files, 1 concern) or has a motivated exception.
- [ ] The plan is within the review document budget, or the exception is stated at the top.
- [ ] N/A interview sections confirmed by the tech lead.
- [ ] Risks and out of scope made explicit.
- [ ] §0 summary present, covering Functional, Architectural and Technical.
- [ ] `⏱ Reading time` line present and up to date on the plan and on every ADR draft.
