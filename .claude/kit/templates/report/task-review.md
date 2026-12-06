<!-- Review document budget (CLAUDE.md §8): ≤ 1 screen (~40 lines). Details stay on the backlog task. -->
## 🔎 TASK-x · CHG-NNN · <task> — Task review (T<k>)

**Verdict**: verifier PASS (V#i) · **Decision needed**: approve or request changes

| Concern | File set | Size (LOC / files) vs estimate | Dev⇄ver iterations |
|---------|----------|--------------------------------|--------------------|
| <1 line> | `src/…`, `tests/…` | 210 / 4 vs ~180 / 3 | i |

### Design conformity
| Element | Signature / placement | vs approved design |
|---------|-----------------------|--------------------|
| `X.method` | `method(a: A): R` · `<area>` / `<role>` | ✓ / Δ <reason> |

### Tests
| Test class | Test method | AC | Result |
|------------|-------------|----|--------|
| `XTest` | `…` | AC-1 | ✓ |

Build ✓ · Lint ✓ · Tests x/y · Minor findings: <none | F1 …>

Review the diff: `git diff -- <file set>` (+ untracked: `<files>`) · Trace: `backlog task TASK-x --plain`
