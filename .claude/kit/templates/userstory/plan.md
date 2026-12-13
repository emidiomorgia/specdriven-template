<!-- Review document budget (CLAUDE.md §8): ≤ ~2 pages (~120 lines). Over budget → split the user story or move detail tables to linked appendix files. -->
# US-NNN · <Title> — Plan
⏱ Reading time: ~N min  <!-- ceil(words/200), recompute at every revision -->

| Branch | Status | Round | Approval date | Sprint | Idea | Parent task |
|--------|--------|-------|---------------|--------|------|-------------|
| `feature/US-NNN-<slug>` | Draft → Approved | R0 | YYYY-MM-DD (at approval) | `Sprint N` (decided at §A, applied at approval) | `TASK-I` or — | `TASK-P` (at approval) |

## 0. TL summary
| Axis | What changes and why (≤ 5 lines each, human readable) |
|------|--------------------------------------------------------|
| Functional | … |
| Architectural | … |
| Technical | … |

## 1. Goal
- <problem / value, max 3 bullets>

## 2. Decision Log (interview)
| Area | Decision | Source | Rationale |
|------|----------|--------|-----------|
| Functional | … | TL | … |
| Architectural | … | TL-confirmed ADR-000X | … |
| Technical | … | TL | … |
| Design | approved with plan P<k> | TL | <n elements, m tests> |

N/A sections (confirmed by TL): <§ — reason>

## 3. Specification (→ userstory-spec.md)
| ID | Requirement | AC |
|----|-------------|----|
| FR-NNN-1 | … | AC-1, AC-2 |

## 4. Architecture
- Impact: <areas and element roles of the Profile's architecture>
- Proposed ADRs: `ADR-NNNN <title>` — <decision in 1 line>
```mermaid
%% optional: only if it clarifies flow/dependencies
```

## 5. Change set (design, binding once the plan is approved)
One row per file / class / method: full signature and abstract of the user story.
| # | File | Op | Class / Module | Placement (area / role) | Method — signature | Abstract |
|---|------|----|----------------|-------------------------|--------------------|----------|
| 1 | `src/…/X.ext` | A | `X` | `<area>` / `<role>` | `method(a: A, b: B): R` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `<area>` / `<role>` | `other(...)` → new signature | … |

## 6. Test plan (design, binding once the plan is approved)
| Test file | Test class | Test method | Element under test | Type | AC |
|-----------|------------|-------------|--------------------|------|----|
| `tests/…/X.test.ext` | `XTest` | `<per test_strategy.naming>` | `X.method` | unit | AC-1 |

## 7. Task breakdown (backlog)
| Task | Backlog ID | File set | Concern | Est. size (LOC / files) | Depends on | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| US-NNN · … | TASK-? | #1, #2 | <1 line> | ~180 / 3 | — | 1 | sdd-developer |
| US-NNN · Verification & closure | TASK-? | — | — | — | all | — | sdd-verifier |

Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 files · 1 concern. Exceptions: <task — reason, or "none">.
Each task is verified by `sdd-verifier` (never by the developer); dependents start when their dependencies are Done. The tech lead approves once, at closure.

## 8. Risks
| Risk | Prob. | Impact | Mitigation |
|------|-------|--------|------------|

## 9. Out of scope
- …
