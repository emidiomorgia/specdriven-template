---
name: sdd-design-review
description: SDD Phase 3 (internal step of sdd-interview and sdd-bootstrap; the tech lead does not run it). Drafts, through sdd-architect, the design of the change - classes, modules, methods (names, parameters, return types, architectural placement) and test classes and methods - which the tech lead then decides on the opened plan.md. The approved design is binding for the plan and the developers.
---

# SDD · Design review

## Trigger
Called by `sdd-interview` §4 (or `sdd-bootstrap` closing) once the Decision Log is ready, **still in plan mode** (read-only).
If the change adds or changes no class, module or public method, the tech lead confirms `Design: N/A — <reason>` and this step is skipped.

## 1. Draft
Delegate to `sdd-architect` (input: request, context map, Decision Log, §2 Profile, ADRs). It returns two tables:

**Design**
| # | Element (class / module) | Op | Placement (area / role per Profile) | Method — full signature | Abstract |
|---|--------------------------|----|-------------------------------------|-------------------------|----------|

**Test design**
| # | Test file | Test class | Test method | Element under test | Type | AC |
|---|-----------|------------|-------------|--------------------|------|----|

Signatures in the Profile's language (parameter types, return type, generics, async, errors). Test naming per `test_strategy.naming`; test placement per `test_strategy.layout`.

## 2. Review loop (round D<k>, on the file)
After `ExitPlanMode` and `sdd-change-init` §A the tables are written **in full** into `plan.md` §5–§6 (≤ ~60 lines per round, CLAUDE.md §8; larger designs → one round per architectural area), together with the recap. The tech lead approves or edits through `AskUserQuestion` on the opened file.
1. Update `⏱ Reading time`, open `plan.md`, short verdict in chat.
2. Edits: apply them **literally** (names, types, placement, tests as written by the tech lead), re-open the file, ask again. No iteration cap.
3. Never change an accepted element on your own: a later need to change it reopens the review for that element.

## 3. Output
- **TL-approved design**: the final tables in plan §5 (change set) and §6 (test plan); `sdd-plan-proposal` keeps them **verbatim**.
- Decision Log row: `Design | approved round D<k> | TL | <n elements, m tests>`.
