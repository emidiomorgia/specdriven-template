## 🏁 CHG-NNN · <Titolo> — Report di chiusura (R<n>)

| Branch | Commit | Diff | Task | Iterazioni dev⇄ver |
|--------|--------|------|------|--------------------|
| `feature/CHG-NNN-<slug>` | `<sha> <msg>` | +A −D in F file | n/n Done | tot (max per task) |

### Requisiti → evidenza
| FR | AC | Test | Esito |
|----|----|------|-------|
| FR-NNN-1 | AC-1 | `tests/…::case` | ✓ |

### Change set eseguito vs plan
| File | Op | Simboli (firma) | Conforme |
|------|----|-----------------|----------|
| `src/…` | A | `X.method(...): R` | ✓ / Δ <motivo> |

### Guida alla review (per task)
| Task | Concern | File set | Size reale (LOC / file) | Stima | Budget |
|------|---------|----------|-------------------------|-------|--------|
| TASK-x · … | … | `src/…`, `tests/…` | 210 / 4 | ~180 / 3 | ✓ / ⚠ eccezione <motivo> |

Review di un task: `git diff main...HEAD -- <file set>`.

### Quality gates
Build ✓ · Lint ✓ · Test x/y · Coverage n% (target t%) · Dependency rules ✓ · ADR ✓

### Deviazioni / debito tecnico / follow-up
- …

### Tracciabilità
Spec · Plan · ADR · Changelog in `docs/changes/CHG-NNN-<slug>/` · Backlog: milestone `CHG-NNN <Titolo>` (`backlog board`)

> ⚠️ Nessun merge eseguito. In attesa di approvazione del tech lead.
