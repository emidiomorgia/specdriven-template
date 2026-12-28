# US-NNN · <Title> — Design
⏱ Reading time: ~N min  <!-- ceil(words/200), recompute at every revision -->

> Proposed until the plan is approved, then **binding** (CLAUDE.md §7).

## Architecture
- Impact: <areas and element roles of the Profile's architecture>
- ADRs: [ADR-NNNN <title>](adr/ADR-NNNN-<slug>.md) — <decision in 1 line>
```mermaid
%% optional: only if it clarifies flow/dependencies
```

<!-- US-001 only: ## Project Profile (YAML block, skill sdd-bootstrap §3) -->

## Change set
One row per file / class / method: full signature and abstract of the user story.
| # | File | Op | Class / Module | Placement (area / role) | Method — signature | Abstract |
|---|------|----|----------------|-------------------------|--------------------|----------|
| 1 | `src/…/X.ext` | A | `X` | `<area>` / `<role>` | `method(a: A, b: B): R` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `<area>` / `<role>` | `other(...)` → new signature | … |

## Test plan
| Test file | Test class | Test method | Element under test | Type | AC |
|-----------|------------|-------------|--------------------|------|----|
| `tests/…/X.test.ext` | `XTest` | `<per test_strategy.naming>` | `X.method` | unit | AC-1 |

<!-- After approval: accepted deviations go in "## Rev <n>" / "## Rev R<n>" sections, deltas only -->
