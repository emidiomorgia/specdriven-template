## 🏁 CHG-NNN · <Title> — Closure report (R<n>)

| Branch | Commit | Diff | Tasks | Dev⇄ver iterations |
|--------|--------|------|-------|--------------------|
| `feature/CHG-NNN-<slug>` | `<sha> <msg>` | +A −D in F files | n/n Done | total (max per task) |

### Requirements → evidence
| FR | AC | Test | Result |
|----|----|------|--------|
| FR-NNN-1 | AC-1 | `tests/…::case` | ✓ |

### Change set executed vs plan
| File | Op | Symbols (signature) | Conforms |
|------|----|---------------------|----------|
| `src/…` | A | `X.method(...): R` | ✓ / Δ <reason> |

### Review guide (per task)
| Task | Concern | File set | Actual size (LOC / files) | Estimate | Budget |
|------|---------|----------|---------------------------|----------|--------|
| TASK-x · … | … | `src/…`, `tests/…` | 210 / 4 | ~180 / 3 | ✓ / ⚠ exception <reason> |

Reviewing a task: `git diff main...HEAD -- <file set>`.

### Quality gates
Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Deviations / technical debt / follow-ups
- …

### Traceability
Spec · Plan · ADR · Changelog in `docs/changes/CHG-NNN-<slug>/` · Backlog: milestone `CHG-NNN <Title>` (`backlog board`)

> ⚠️ No merge performed. Awaiting tech lead approval.
