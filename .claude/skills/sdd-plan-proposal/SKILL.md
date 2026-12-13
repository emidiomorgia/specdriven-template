---
name: sdd-plan-proposal
description: SDD Phase 4. Completes the draft `plan.md` on the feature branch and submits it to the tech lead, opened in the editor, as the **single approval gate** (design, tasks and ADRs together), embedding the proposed design (files, classes, methods, signatures, placement, test classes and methods), with the parallelizable task breakdown, within the review document budget.
---

# SDD · Plan proposal

## Input
Context map (intake), Decision Log and **proposed design** (Phases 2–3, `sdd-interview` / `sdd-bootstrap`), §2 Profile and current ADRs. For non-trivial user stories delegate the draft of ADRs, task breakdown and risks to `sdd-architect`, passing it all the input (proposed design included). You validate and refine.

## Optional interview
If the task definition needs decisions the Decision Log does not cover (wave order, feature flags, rollout, ADR alternatives, task split), ask them with `AskUserQuestion` first; otherwise go straight to the files.

## Rules
- Write the proposed ADRs as drafts `docs/userstories/US-NNN-<slug>/adr/ADR-NNNN-<slug>.md` (`templates/userstory/adr.md`, status `Proposed`, numbering per `sdd-userstory-init` §B1), each with `⏱ Reading time`, and open them with the plan.
- The plan is addressed to the tech lead: technical, dense, no introductory prose.
- The plan opens with **§0 TL summary**: three blocks **Functional · Architectural · Technical**, human readable, ≤ ~5 lines each (what changes and why, from the Decision Log). §5 follows with one row per file / class / method: full signature and abstract of the user story.
- §5 change set and §6 test plan are the drafted design **verbatim**: no renaming, no new signatures, no moved placement by you. Anything missing from the design (e.g. a file needed by the breakdown) is added to §5/§6 and flagged to the tech lead in the verdict. They become binding at approval.
- The test plan is always mandatory: test file, test class and test method for each AC.
- The breakdown's tasks (they become the user story's **subtasks**, the user story itself being the parent task in the sprint) must have disjoint file sets within the same wave.
- Every task respects the **review budget** of CLAUDE.md §7 (or §9) and declares concern and estimated size; exceptions must be motivated under the plan's §7 table.
- The plan respects the **review document budget** of CLAUDE.md §8 (≤ ~2 pages): over budget → propose splitting the user story, or move detail tables (design tables over ~60 lines included) to appendix files linked from the plan.
- The US-ID is the one assigned at `sdd-userstory-init` §A.
- Structure: `.claude/kit/templates/userstory/plan.md`. The plan **is** the user story's `plan.md` (already on the branch, `Status: Draft`): approval only flips the status, **no rewrites**.
- Line 2 carries `⏱ Reading time: ~N min` (CLAUDE.md §8), recomputed at every round.

## Review loop (round P<k>)
1. Update the reading time, open `plan.md` in the editor, give a short verdict in chat and ask `AskUserQuestion` (`Approve plan` · `Edit (describe in Other)`).
2. Approved → `sdd-userstory-init` §B (plan `Approved`, backlog, ROADMAP), then Phase 5.
3. Not approved → the tech lead describes the edits; apply them **literally**; an edit touching §5–§6 makes `sdd-architect` re-derive the affected tasks and ADR drafts (`sdd-design-review` §2); then re-open the **whole updated plan** and ask again. No iteration cap. Execution never starts before approval.

## Checklist before asking for approval
- [ ] Every Decision Log row has source `TL` or `TL-confirmed`.
- [ ] §5 and §6 match the drafted design exactly, additions flagged (or `Design: N/A` confirmed).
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
