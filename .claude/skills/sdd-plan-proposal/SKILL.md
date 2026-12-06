---
name: sdd-plan-proposal
description: SDD Phase 2. Composes the plan to submit to the tech lead via ExitPlanMode, embedding the TL-approved design (files, classes, methods, signatures, placement, test classes and methods), with the parallelizable task breakdown, within the review document budget.
---

# SDD · Plan proposal

## Input
Context map (Phase 0), Decision Log (Phase 1), **TL-approved design** (Phase 1b, `sdd-design-review`), §2 Profile and current ADRs. For non-trivial changes delegate the draft of ADRs, task breakdown and risks to `sdd-architect`, passing it all the input. You validate and refine.

## Rules
- The plan is addressed to the tech lead: technical, dense, no introductory prose.
- §5 change set and §6 test plan are the TL-approved design **verbatim**: no renaming, no new signatures, no moved placement. Anything missing from the design (e.g. a file needed by the breakdown) reopens `sdd-design-review` for that element.
- The test plan is always mandatory: test file, test class and test method for each AC.
- The breakdown's tasks must have disjoint file sets within the same wave.
- Every task respects the **review budget** of CLAUDE.md §7 (or §9) and declares concern and estimated size; exceptions must be motivated under the plan's §7 table.
- The plan respects the **review document budget** of CLAUDE.md §8 (≤ ~2 pages): over budget → propose splitting the change, or move detail tables to appendix files linked from the plan.
- The CHG-ID is provisional (`CHG-NNN` computed as per `sdd-change-init` §1).
- Structure: `.claude/kit/templates/change/plan.md`. The approved plan becomes the change's `plan.md` **without rewrites**.

## Checklist before `ExitPlanMode`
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
