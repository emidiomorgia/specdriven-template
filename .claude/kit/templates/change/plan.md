# CHG-NNN · <Titolo> — Plan

| Branch | Stato | Round | Data approvazione | Milestone |
|--------|-------|-------|-------------------|-----------|
| `feature/CHG-NNN-<slug>` | Approved | R0 | YYYY-MM-DD | `CHG-NNN <Titolo>` |

## 1. Obiettivo
- <problema / valore, max 3 bullet>

## 2. Decision Log (intervista)
| Area | Decisione | Fonte | Rationale |
|------|-----------|-------|-----------|
| Funzionale | … | TL | … |
| Architetturale | … | codice/ADR-000X | … |
| Tecnica | … | assunzione | … |

Sezioni N/A: <§ — motivo>

## 3. Specifica (→ change-spec.md)
| ID | Requisito | AC |
|----|-----------|----|
| FR-NNN-1 | … | AC-1, AC-2 |

## 4. Architettura
- Impatto: <layer/bounded context/moduli>
- ADR proposti: `ADR-NNNN <titolo>` — <decisione in 1 riga>
```mermaid
%% opzionale: solo se chiarisce flusso/dipendenze
```

## 5. Change set
| # | File | Op | Classe / Modulo | Metodo — firma | Abstract |
|---|------|----|-----------------|----------------|----------|
| 1 | `src/…/X.ext` | A | `X` (tipo tattico) | `method(a: A, b: B): Result<C, E>` | … |
| 2 | `src/…/Y.ext` | M | `Y` | `other(...)` → firma nuova | … |

## 6. Test plan
| File test | Caso | Tipo | AC |
|-----------|------|------|----|
| `tests/…/X.test.ext` | `should_… when …` | unit | AC-1 |

## 7. Task breakdown (backlog)
| Task | ID backlog | File set | Concern | Size stim. (LOC / file) | Dipende da | Wave | Agent |
|------|-----------|----------|---------|-------------------------|------------|------|-------|
| CHG-NNN · … | TASK-? | #1, #2 | <1 riga> | ~180 / 3 | — | 1 | sdd-developer |
| CHG-NNN · Verifica & chiusura | TASK-? | — | — | — | tutti | — | sdd-verifier |

Review budget (CLAUDE.md §7): ≤ ~400 LOC · ≤ ~10 file · 1 concern. Eccezioni: <task — motivo, oppure "nessuna">.

## 8. Rischi
| Rischio | Prob. | Impatto | Mitigazione |
|---------|-------|---------|-------------|

## 9. Out of scope
- …
