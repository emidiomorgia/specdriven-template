<!-- Review document budget (CLAUDE.md §8): ≤ ~1.5 pages (~80 lines). Tasks already approved in task review are referenced, not repeated. -->
## 🏁 CHG-NNN · <Title> — Closure report (R<n>)

**Verdict**: global verification PASS · **Decision needed**: final verification and approval

| Branch | Commit | Diff | Tasks | Dev⇄ver iterations | TL task reviews |
|--------|--------|------|-------|--------------------|-----------------|
| `feature/CHG-NNN-<slug>` | `<sha> <msg>` | +A −D in F files | n/n Done | total (max per task) | n approved · m change rounds |

### Requirements → evidence
| FR | AC | Test class · method | Result |
|----|----|---------------------|--------|
| FR-NNN-1 | AC-1 | `XTest · …` | ✓ |

### Change set executed vs approved design
| File | Op | Symbols (signature) | Conforms |
|------|----|---------------------|----------|
| `src/…` | A | `X.method(...): R` | ✓ / Δ <reason, Rev ref> |

### Tasks (approved in task review)
| Task | Concern | Size (LOC / files) | Budget | TL rounds |
|------|---------|--------------------|--------|-----------|
| TASK-x · … | … | 210 / 4 | ✓ / ⚠ exception <reason> | T1 ✓ |

### Quality gates
Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Deviations / technical debt / follow-ups
- …

### TL final verification
- [ ] `<commands.build>` · `<commands.lint>` · `<commands.test>` green on your machine
- [ ] `git diff main...HEAD --stat` matches the change set above
- [ ] Behavior of the ACs checked (manual or test run)
- [ ] Docs in `docs/changes/CHG-NNN-<slug>/` consistent with the code

### Traceability
Spec · Plan · ADR · Changelog in `docs/changes/CHG-NNN-<slug>/` · Backlog: milestone `CHG-NNN <Title>` (`backlog board`)

> ⚠️ No merge performed. Awaiting tech lead approval.
