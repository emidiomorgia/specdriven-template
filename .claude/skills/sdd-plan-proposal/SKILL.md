---
name: sdd-plan-proposal
description: SDD Phase 2. Composes the plan to submit to the tech lead via ExitPlanMode, with the mandatory change set tables (files, classes, methods, signatures, abstracts), test plan and parallelizable task breakdown.
---

# SDD · Plan proposal

## Input
Context map (Phase 0), Decision Log (Phase 1), §2 Profile and current ADRs. For non-trivial changes delegate the draft of the change set to `sdd-architect`, passing it all the input. You validate and refine.

## Rules
- The plan is addressed to the tech lead: technical, dense, no introductory prose.
- The **change set table is mandatory and complete**: every file created, modified or deleted, with every class and every public or relevant method with a **full signature** in the language's syntax (parameter types, return type, generics, async, exceptions or Result).
- The test table is mandatory if `tdd: true` or if tests are requested; otherwise a summary line per test file is enough.
- The breakdown's tasks must have disjoint file sets within the same wave.
- Every task respects the **review budget** of CLAUDE.md §7 (or §9) and declares concern and estimated size; exceptions must be motivated under the plan's §7 table.
- The CHG-ID is provisional (`CHG-NNN` computed as per `sdd-change-init` §1).
- Structure: `.claude/kit/templates/change/plan.md`. The approved plan becomes the change's `plan.md` **without rewrites**.

## Checklist before `ExitPlanMode`
- [ ] Every FR has at least one AC; every AC is covered by at least one test (or motivated N/A).
- [ ] Every change set row respects the Profile's `dependency_rules`.
- [ ] The proposed ADRs have alternatives and consequences.
- [ ] Waves have no file overlaps.
- [ ] Every task is within the review budget (LOC, files, 1 concern) or has a motivated exception.
- [ ] N/A interview sections declared.
- [ ] Risks and out of scope made explicit.
