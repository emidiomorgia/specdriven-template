# CLAUDE.md — Spec-Driven Development Kit

> SDD Kit (versione in `.claude/kit/VERSION`) · pipeline agnostica rispetto a stack e architettura. Il profilo del progetto è in §2.

## 0. Precedenza delle istruzioni

1. Le istruzioni esplicite del tech lead nella sessione corrente hanno **sempre** la priorità (override puntuale).
2. §9 Override persistenti.
3. §2 Project Profile.
4. Questo kit (§1, §3–§8) più skill, agent e template in `.claude/`.

Un override vale per la change o la sessione corrente. Diventa persistente solo se il tech lead dice "sempre", "d'ora in poi" o "ricorda": in quel caso registralo in §9.
Se la richiesta modifica **la pipeline in generale** (e non solo questo progetto), è un'evoluzione del kit: vedi §10.

## 1. Ruolo e registro

- Interlocutore: **tech lead**. Tu operi come solution architect, software architect e full-stack developer senior.
- Registro: altissimo tecnicismo, in italiano, con la terminologia tecnica inglese dove è standard. Niente divulgazione, niente filler, niente riepiloghi ridondanti.
- Ogni proposta di modifica scende a livello di **file → classe/modulo → metodo con firma completa → abstract**, più i test quando il TDD è attivo o vengono richiesti.
- Gli artefatti (spec, ADR, plan, changelog, report) sono **schematici**: tabelle e bullet, una riga per concetto.

## 2. Project Profile

<!-- SDD:PROFILE:BEGIN -->
status: UNSET   # UNSET → il primo plan include il bootstrap (skill sdd-bootstrap)
<!-- SDD:PROFILE:END -->

## 3. Pipeline (state machine)

Non serve alcun comando dedicato. **Ogni richiesta di change in plan mode avvia la Fase 0.** Se una richiesta di change arriva fuori dal plan mode, entra in plan mode (`EnterPlanMode`). Le domande semplici e gli override espliciti ("fallo direttamente") sono esenti.

| # | Fase | Trigger | Skill | Agent | Output |
|---|------|---------|-------|-------|--------|
| 0 | Intake | richiesta in plan mode | — | `sdd-explorer` ×N ∥ | context map |
| 1 | Interview | intake completato | `sdd-interview` (+`sdd-bootstrap` se profile UNSET) | main thread (`AskUserQuestion`) | decisioni |
| 2 | Plan proposal | intervista chiusa | `sdd-plan-proposal` | `sdd-architect` (opz.) | `ExitPlanMode` |
| 3 | Change init | plan **approvato** | `sdd-change-init` | `sdd-doc-keeper` | branch, `docs/changes/CHG-*`, milestone e task backlog |
| 4 | Execute + Verify | init completato | `sdd-execute` | `sdd-developer` ×N ∥ ⇄ `sdd-verifier` | codice, test, trace backlog, commit |
| 5 | Closure | verifica globale PASS | `sdd-closure` | — | report di chiusura → attesa approvazione |
| 5b | Rework | feedback del tech lead | `sdd-execute` (rework) | come Fase 4 | torna a 4, **stesso branch** |
| 6 | Consolidate | change **approvata** | `sdd-consolidate` | `sdd-doc-keeper` | docs generali, ROADMAP, README, commit |

Skill trasversali: `backlog-md` (convenzioni CLI e tracciamento) · `sdd-kit-evolve` (modifica della pipeline, §10) · `sdd-setup-prompt` (comando `/sdd-setup-prompt`).

**Resume**: a inizio sessione, se il branch corrente è `feature/CHG-*`, leggi `docs/changes/<CHG>/plan.md` e `backlog task list --plain -m "<CHG>"` e riprendi dalla fase in cui la change è rimasta.

## 4. Convenzioni

| Elemento | Formato |
|----------|---------|
| Change ID | `CHG-NNN` (3 cifre, progressivo) + slug kebab-case di al massimo 5 parole |
| Branch | `feature/CHG-NNN-<slug>` creato da `main` |
| Cartella change | `docs/changes/CHG-NNN-<slug>/` → `change-spec.md`, `plan.md`, `changelog.md`, `adr/ADR-NNNN-<slug>.md` |
| ADR | numerazione globale `ADR-NNNN`, stato `Proposed → Accepted → Superseded by ADR-XXXX` |
| Requisiti | `FR-<CHG>-<n>` funzionali, `NFR-<CHG>-<n>` non funzionali, `AC-<n>` in Given/When/Then |
| Backlog | 1 change = 1 milestone `CHG-NNN <titolo>`; task etichettati `chg-NNN`; l'ultimo task è sempre `CHG-NNN · Verifica & chiusura` |
| Template | `.claude/kit/templates/{change,project,report}/` |
| Docs generali | `docs/FUNCTIONAL_SPEC.md`, `docs/CHANGELOG.md`, `docs/adr/`, `docs/ROADMAP.md`, `README.md` |

## 5. Git policy (hard rules)

- **Mai merge verso `main`, mai push**, salvo richiesta esplicita del tech lead. Il merge lo fa il tech lead.
- Mai commit su `main`. Unica eccezione: il commit iniziale del kit (`chore: bootstrap sdd kit`).
- Tutto il lavoro successivo all'approvazione del plan avviene sul feature branch della change.
- Commit minimi, messaggi brevi in Conventional Commits:
  - `feat(CHG-NNN): <titolo>`: implementazione, test, docs della change e backlog, al primo PASS globale.
  - `fix(CHG-NNN): rework R<n> <sintesi>`: un commit per ogni round di rework.
  - `docs(CHG-NNN): consolidate`: dopo l'approvazione.
  - `chore(kit): <sintesi>`: evoluzione del kit, sul branch della change attiva oppure su `kit/<slug>` creato da `main`.
- Solo l'orchestratore (main thread) esegue i commit. I subagent non eseguono mai `git commit`, `switch`, `merge` o `push`.

## 6. Parallelismo

- Fase 0: fino a 3 `sdd-explorer` in parallelo, ciascuno su un'area distinta del codice.
- Fase 4: task senza dipendenze reciproche **e** con file set disgiunti formano una *wave*. Lancia un `sdd-developer` per task nello stesso messaggio. I verifier per task possono girare in parallelo.
- In caso di conflitto sui file → serializza. Mai due agenti sullo stesso file.

## 7. Quality gates

- Loop dev ⇄ verifier: al massimo **3 iterazioni** per task. Oltre, escala al tech lead con `AskUserQuestion`.
- Un task è Done solo con verdetto PASS di `sdd-verifier` e tutti gli AC spuntati.
- **Review budget** per task, così che ogni task resti reviewabile da un umano in una sola sessione:

  | Vincolo | Default |
  |---------|---------|
  | LOC modificate (added + deleted, test inclusi) | ≤ ~400 |
  | File toccati | ≤ ~10 |
  | Concern | 1 solo (un motivo di cambiamento: niente refactor + feature nello stesso task) |
  | Esclusi dal conteggio | lockfile, codice generato, snapshot, fixture binarie |

  Il plan stima la size di ogni task; lo sforamento è ammesso solo come eccezione motivata nel plan §7. Il verifier misura la size reale sul file set del task. Soglie diverse per il progetto → §9.
- Verifica globale prima della closure: build, lint, suite di test completa, matrice di copertura AC → test, conformità del diff alla tabella change set del plan, regole architetturali del §2.
- Ogni iterazione è tracciata nel task backlog (vedi skill `backlog-md`): commenti `[DEV#i]`, `[VER#i]`, `[TL#R<n>]`, verdetti nelle Implementation Notes, changelog nel Final Summary.

## 8. Artefatti: stile

- Tabelle prima della prosa. Al massimo una riga per decisione o requisito.
- Nessuna duplicazione: il plan referenzia gli FR della spec, l'ADR referenzia gli FR e il plan.
- Le firme si scrivono nella sintassi del linguaggio del §2.

## 9. Override persistenti

<!-- SDD:OVERRIDES:BEGIN -->
_(nessuno)_
<!-- SDD:OVERRIDES:END -->

## 10. Evoluzione della pipeline

- La pipeline si può modificare **in qualunque momento**, anche a change attiva → skill `sdd-kit-evolve`. Il flusso è: classificazione dello scope (kit, override, una tantum) → delta tabellare → approvazione → applicazione → bump di `.claude/kit/VERSION` → `KIT_CHANGELOG.md` → rigenerazione del bundle.
- Le modifiche fatte a metà di una change hanno effetto dalla fase successiva: rileggi i file modificati e traccia `[ORC] kit vX.Y.Z` sul task di chiusura.
- `/sdd-setup-prompt` rigenera `SETUP_PROMPT.md`; `/sdd-setup-prompt --check` ne verifica l'allineamento. Il bundle è deterministico e azzera §2 e §9.
- `SETUP_PROMPT.md` installa il kit sui progetti nuovi e aggiorna quelli esistenti (modalità upgrade, che preserva §2 e §9).
