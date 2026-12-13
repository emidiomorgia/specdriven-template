---
name: sdd-design-review
description: SDD Phase 3 (internal step of sdd-interview and sdd-bootstrap; the tech lead does not run it). Drafts, through sdd-architect, the design of the user story - classes, modules, methods (names, parameters, return types, architectural placement) and test classes and methods - which the tech lead decides together with the plan (single approval gate, Phase 4). The design, once the plan is approved, is binding for the plan and the developers.
---

# SDD · Design review

## Trigger
Called by `sdd-interview` §4 (or `sdd-bootstrap` closing) once the Decision Log is ready, **still in plan mode** (read-only).
If the user story adds or changes no class, module or public method, the tech lead confirms `Design: N/A — <reason>` and this step is skipped.

## 1. Draft
Delegate to `sdd-architect` (input: request, context map, Decision Log, §2 Profile, ADRs). It returns two tables:

**Design**
| # | Element (class / module) | Op | Placement (area / role per Profile) | Method — full signature | Abstract |
|---|--------------------------|----|-------------------------------------|-------------------------|----------|

**Test design**
| # | Test file | Test class | Test method | Element under test | Type | AC |
|---|-----------|------------|-------------|--------------------|------|----|

Signatures in the Profile's language (parameter types, return type, generics, async, errors). Test naming per `test_strategy.naming`; test placement per `test_strategy.layout`.

## 2. Review (inside the plan gate, round P<k>)
After `ExitPlanMode` and `sdd-userstory-init` §A the tables are written **in full** into `plan.md` §5–§6 as the *proposed* design. **No separate approval**: the tech lead reviews and approves them with the complete plan (`sdd-plan-proposal`, round P<k>).
1. Edits to §5–§6 are applied **literally** (names, types, placement, tests as written by the tech lead); `sdd-architect` then re-derives the affected tasks and ADR drafts.
2. Design tables over ~60 lines → detail in an appendix file linked from the plan (CLAUDE.md §8).
3. After plan approval never change an element on your own: a later need to change it goes back to the tech lead.

## 3. Output
- **Design**: the tables in plan §5 (change set) and §6 (test plan); binding once the plan is `Approved`.
- Decision Log row: `Design | approved with plan P<k> | TL | <n elements, m tests>` (written at approval).
