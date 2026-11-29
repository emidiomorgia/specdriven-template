---
name: sdd-interview
description: Fase 1 SDD. Intervista strutturata del tech lead (funzionale, architetturale, tecnica) tramite AskUserQuestion durante il plan mode, prima di proporre il plan. Si usa per ogni nuova richiesta di change.
---

# SDD · Interview

## Precondizioni
- Plan mode attivo e Fase 0 completata: context map prodotta da `sdd-explorer` (sui progetti greenfield può essere vuota).
- Se `CLAUDE.md §2 status: UNSET`, esegui **prima** la sezione Setup della skill `sdd-bootstrap`.

## Protocollo
1. Per ogni sezione, nell'ordine **Funzionale → Architetturale → Tecnica**:
   - Scarta le domande la cui risposta è già nella richiesta, nel codice, nel §2 Profile, negli ADR o in `docs/FUNCTIONAL_SPEC.md`. Raccogli le assunzioni.
   - Se la sezione non è applicabile (es. un refactor puro senza impatto funzionale), saltala e annotalo per il plan: `§<Sezione>: N/A — <motivo>`.
   - Fai **una** chiamata `AskUserQuestion` per sezione (al massimo 4 domande). Una seconda chiamata è ammessa solo se le risposte aprono punti bloccanti.
2. Regole per le domande:
   - `header` è il nome della sezione abbreviato più il tema (es. `Arch·Persist`).
   - Da 2 a 4 opzioni. L'opzione raccomandata va per prima con il suffisso `(Raccomandato)`.
   - La `description` di ogni opzione indica il trade-off tecnico concreto: complessità, accoppiamento, costo di cambio, impatto sui test.
   - Usa `preview` per confrontare alternative di codice, layout di package o firme.
   - Usa `multiSelect` solo per scelte additive (es. tipi di test, NFR).
   - Non chiedere mai cose che puoi verificare da solo.
3. Chiusura: costruisci la **Decision Log** che confluirà nel plan (§2 del template plan).

| Area | Decisione | Fonte (TL / codice / assunzione) | Rationale |

## Question bank (seleziona solo le domande pertinenti)

**Funzionale**
- Attori e ruoli; casi d'uso primari e secondari.
- Regole di business e invarianti; stati e transizioni.
- Edge case, error handling lato utente, idempotenza.
- AC misurabili; NFR funzionali (i18n, a11y, audit).
- Dati: entità, ciclo di vita, retention, privacy.
- Out of scope esplicito.

**Architetturale**
- Collocazione nel modello: bounded context o modulo, layer coinvolti.
- Pattern: CQRS, event-driven, saga, outbox, ports & adapters.
- Integrazione: sync o async, contratto (REST, GraphQL, gRPC, eventi), versioning.
- Persistenza: modello, confini transazionali, consistenza (strong o eventual), migrazioni.
- Cross-cutting: authn/authz, osservabilità (log, metriche, trace), resilienza (retry, circuit breaker), caching.
- Impatto su ADR esistenti: estende, sostituisce o è in conflitto.

**Tecnica**
- Librerie nuove e relativa licenza; versioni.
- Modello di errore (exception o Result/Either); validazione.
- Strategia di test: unit, integration, contract, e2e; fixture; test double.
- Performance budget; concorrenza.
- Feature flag; backward compatibility; strategia di rollout.
- Tooling: lint, format, codegen.
