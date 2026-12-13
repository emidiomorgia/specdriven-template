---
name: sdd-design-review
description: SDD Phase 1b, after the interview and before the plan. The tech lead decides the design of the change - new or changed classes, modules and methods (names, parameters, return types, architectural placement) and the test classes and test methods - on a draft prepared by sdd-architect. The approved design is binding for the plan and the developers.
---

# SDD · Design review

## Trigger
Interview closed (Decision Log ready), change open on its feature branch.
If the change adds or changes no class, module or public method, ask the tech lead to confirm `Design: N/A — <reason>` and go to `sdd-plan-proposal`.

## 1. Draft
Delegate to `sdd-architect` (input: request, context map, Decision Log, §2 Profile, ADRs). It returns two tables:

**Design**
| # | Element (class / module) | Op | Placement (area / role per Profile) | Method — full signature | Abstract |
|---|--------------------------|----|-------------------------------------|-------------------------|----------|

**Test design**
| # | Test file | Test class | Test method | Element under test | Type | AC |
|---|-----------|------------|-------------|--------------------|------|----|

Signatures in the Profile's language (parameter types, return type, generics, async, errors). Test naming per `test_strategy.naming`; test placement per `test_strategy.layout`.

## 2. Review loop (round D<k>)
1. Write both tables **in full** into `plan.md` §5–§6 (draft), within the review document budget (CLAUDE.md §8: ≤ ~60 lines per round; larger designs → one round per architectural area), update the `⏱ Reading time` line and open the file in the editor. Chat carries only a short verdict.
2. `AskUserQuestion`: `Accept design` · `Edit (describe in Other)`.
3. On edits: apply them **literally** (names, types, placement, tests as written by the tech lead) to `plan.md`, re-open it, ask again. No iteration cap.
4. Never change an accepted element on your own: a later need to change it reopens the review for that element.

## 3. Output
- **TL-approved design**: the final tables, already in plan §5 (change set) and §6 (test plan); `sdd-plan-proposal` keeps them **verbatim**.
- Decision Log row: `Design | approved round D<k> | TL | <n elements, m tests>`.
