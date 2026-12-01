# CHG-NNN · <Title> — Plan

| Branch | Status | Round | Approval date | Milestone |
|--------|--------|-------|---------------|-----------|
| `feature/CHG-NNN-<slug>` | Approved | R0 | YYYY-MM-DD | `CHG-NNN <Title>` |

## 1. Goal
- <problem / value, max 3 bullets>

## 2. Decision Log (interview)
| Area | Decision | Source | Rationale |
|------|----------|--------|-----------|
| Functional | … | TL | … |
| Architectural | … | code/ADR-000X | … |
| Technical | … | assumption | … |

N/A sections: <§ — reason>

## 3. Specification (→ change-spec.md)
| ID | Requirement | AC |
|----|-------------|----|
| FR-NNN-1 | … | AC-1, AC-2 |

## 4. Architecture
- Impact: <layer/bounded context/modules>
- Proposed ADRs: `ADR-NNNN <title>` — <decision in 1 line>
```mermaid
%% optional: only if it clarifies flow/dependencies
```

## 5. Change set
| # | File | Op | Class / Module | Method — signature | Abstract |
|---|------|----|----------------|--------------------|----------|
| 1 | `src/…/X.ext` | A | `X` (tactical type) | `method(a: A, b: B): Result<C, E>` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `other(...)` → new signature | … |

## 6. Test plan
| Test file | Case | Type | AC |
|-----------|------|------|----|
| `tests/…/X.test.ext` | `should_… when …` | unit | AC-1 |

## 7. Task breakdown (backlog)
| Task | Backlog ID | File set | Concern | Est. size (LOC / files) | Depends on | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| CHG-NNN · … | TASK-? | #1, #2 | <1 line> | ~180 / 3 | — | 1 | sdd-developer |
| CHG-NNN · Verification & closure | TASK-? | — | — | — | all | — | sdd-verifier |

Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 files · 1 concern. Exceptions: <task — reason, or "none">.

## 8. Risks
| Risk | Prob. | Impact | Mitigation |
|------|-------|--------|------------|

## 9. Out of scope
- …
