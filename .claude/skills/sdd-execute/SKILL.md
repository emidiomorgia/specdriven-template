---
name: sdd-execute
description: Fase 4 SDD (e rework 5b). Orchestrazione dello sviluppo per wave parallele di sdd-developer, loop di verifica con sdd-verifier tracciato su backlog.md, verifica globale e commit della change sul feature branch.
---

# SDD · Execute ⇄ Verify

## 0. Precondizioni
Branch `feature/CHG-NNN-*` attivo, cartella della change presente, task backlog creati. In rework: `R = n` (round), feedback già registrato (§5).

## 1. Pianificazione delle wave
Dal plan §7 costruisci il DAG dei task. Una wave è un insieme di task con dipendenze soddisfatte **e** file set disgiunti. Il task `Verifica & chiusura` resta sempre fuori dalle wave.

## 2. Wave loop
Per ogni wave, **in un unico messaggio** lancia un `Agent(subagent_type: "sdd-developer")` per ciascun task. Prompt minimo:
```
TASK: TASK-x · CHG: CHG-NNN-<slug> · ITER: i · ROUND: R<n>|R0
SCOPE FILES: <elenco esclusivo>
PLAN ROWS: <righe della tabella change set pertinenti>
AC: <AC-n...>
FINDINGS DA RISOLVERE: <solo per i > 1, dal [VER#i-1]>
```
Al ritorno di ogni developer lancia `sdd-verifier` sullo stesso task (i verifier di task diversi vanno in parallelo).
- `PASS` → il task è Done (lo imposta il verifier).
- `FAIL` → `i += 1` e riavvia il developer con i findings. Se `i > 3`, fermati: `AskUserQuestion` al tech lead con i findings residui e le opzioni (accetta il debito tecnico, cambia approccio, ridimensiona lo scope).
- `OVERSIZE` dal developer, o finding di review budget dal verifier → `AskUserQuestion` al tech lead: `Split del task (Raccomandato)` (mini change set con i nuovi task `CHG-NNN · <task> · <parte>`, plan §7 aggiornato con una sezione `## Rev`) · `Eccezione motivata` (registrata nel plan §7) · `Ridimensiona lo scope`.

L'orchestratore non modifica il codice: delega sempre ai developer.

## 3. Verifica globale
A wave completate, `sdd-verifier` in modalità `GLOBAL` sul task `Verifica & chiusura`:
- `commands.build`, `commands.lint` e `commands.test` (suite completa) del Profile.
- Matrice FR → AC → test.
- Conformità: `git diff --stat main...HEAD` più i file untracked confrontati con la tabella change set (file mancanti o extra, firme divergenti).
- Rispetto delle `dependency_rules`; ADR rispettati.

Esito `FAIL` → crea o riapri i task interessati e torna al §2.

## 4. Chiusura della fase
1. Compila `docs/changes/<CHG>/changelog.md` (Added, Changed, Fixed, Removed più la tabella Verifica), sezione `R0` o `R<n>`.
2. Commit:
   - R0: `git add -A && git commit -m "feat(CHG-NNN): <titolo>"`
   - rework: `git commit -m "fix(CHG-NNN): rework R<n> <sintesi>"`
3. Passa alla skill `sdd-closure`.

## 5. Rework (Fase 5b)
1. Registra il feedback: `backlog task edit <closure-task> --comment "[TL#R<n>] <feedback>" --comment-author "@tech-lead"`. Riporta lo stesso commento sui task impattati.
2. Classifica il feedback:
   - **Fix in scope**: riapri i task esistenti (`-s "To Do"`).
   - **Delta di scope**: mostra un mini change set (stessa tabella del plan) e chiedi conferma con `AskUserQuestion`, poi crea i nuovi task `CHG-NNN · R<n> · <task>` con label `rework`, ciascuno entro il review budget di CLAUDE.md §7.
3. Aggiorna `change-spec.md`, `plan.md` e gli ADR con una sezione `## Rev R<n>` (solo i delta), quindi riparti dal §1.
