<div align="center">

# specdriven-template

### Spec-Driven Development per Claude Code
**Decidi tu. Claude imposta, costruisce e verifica. Ogni approvazione è un vero file `.md` aperto nel tuo editor.**

[![Kit](https://img.shields.io/badge/SDD%20kit-v2.2.0-8A2BE2)](.claude/kit/KIT_CHANGELOG.md)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-agents%20%2B%20skills-D97757)](#-struttura-del-kit)
[![Backlog.md](https://img.shields.io/badge/tasks-Backlog.md-0A7EA4)](https://github.com/MrLesk/Backlog.md)
[![Stack](https://img.shields.io/badge/stack-agnostico-555)](#-il-project-profile)
[![Git](https://img.shields.io/badge/git-non%20fa%20mai%20merge%20al%20posto%20tuo-2EA043)](#-regole-del-gioco)

[Pipeline](#-la-pipeline) · [Sprint e idee](#-sprint-idee-e-burndown) · [Backlog.md e pagine di tracking](#-compatibilità-con-backlogmd-e-pagine-di-tracking) · [Avvio rapido](#-avvio-rapido) · [Ciclo completo](#-un-ciclo-completo-dal-progetto-vergine-alla-user-story-chiusa) · [Comandi manuali](#-lo-stesso-ciclo-con-i-comandi-manuali) · [Installazione](#-installare-il-kit-su-un-nuovo-progetto) · [Upgrade](#-aggiornare-il-kit-in-un-progetto) · [Manutenzione del kit](#-manutenzione-del-kit-in-questo-repository) · [FAQ](#-faq)

🌐 [English](README.md) · **Italiano**

</div>

---

## 📖 Di cosa si tratta
Un **kit** da copiare in qualsiasi repository. Trasforma Claude Code in una pipeline disciplinata: intervista → design → plan → sviluppo parallelo → verifica indipendente → review, con un feature branch per user story e **nessun merge senza di te**.

| Ottieni | Come |
|---------|------|
| **Nessuna assunzione** | intervista strutturata (Funzionale → Tecnico → Architetturale); i fatti dedotti vengono solo proposti per conferma |
| **Il design è tuo** | classi, metodi, firme, collocazione, classi e metodi di test li approvi tu, insieme al plan, prima di qualsiasi codice |
| **File, non muri di chat** | ogni punto di approvazione è un `.md` aperto nel tuo editor, con il **⏱ tempo di lettura** alla riga 2 |
| **QA indipendente** | l'agent che scrive il codice non lo verifica mai (`sdd-developer` ≠ `sdd-verifier`) |
| **Lavoro revisionabile** | task entro ~400 LOC / ~10 file / 1 concern; plan ≤ ~2 pagine; review di chiusura ≤ ~2 pagine |
| **Tracciabilità completa** | spec, ADR, plan, changelog per user story + ogni iterazione dev ⇄ verifier su Backlog.md |
| **Pianificazione agile** | backlog di idee → user story → task (subtask), raggruppati in sprint con burndown automatico, tutto su Backlog.md |
| **Agnostico allo stack** | nessuno stile predefinito: architettura e strategia di test vivono nel Project Profile che definisci **tu** |

---

## 🔁 La pipeline
👤 = decidi tu · 🤖 = lavora Claude. Il plan mode (sola lettura) copre le interviste; i file compaiono sul feature branch **alla chiusura dell'intervista**.

```mermaid
flowchart TD
  P1["① Setup del kit<br/>Esegui @SETUP_PROMPT.it.md"]:::tl --> P2
  subgraph PLANMODE["PLAN MODE · sola lettura"]
    direction TB
    P2["② Bootstrap (solo prima user story)<br/>/sdd-bootstrap<br/>intervista F → T → A"]:::tl
    P3["③ Intervista della user story<br/>/sdd-interview<br/>intervista F → T → A + bozza di design"]:::tl
  end
  IDEAS["💡 Backlog di idee<br/>/sdd-idea · stato Backlog"]:::tl
  SPR[("🏁 Sprint N · /sdd-sprint<br/>user story = task padre<br/>task = subtask<br/>SPRINTS.md · burndown")]:::ai
  IDEAS -.->|"scegli un'idea"| P3
  P3 -.->|"parcheggia la richiesta"| IDEAS
  P2 -->|"ExitPlanMode · branch aperto · file scritti"| A2
  P3 -->|"ExitPlanMode · branch aperto · file scritti"| A3
  A2["📄 bozze plan.md + userstory-spec.md<br/>nessuna approvazione"]:::file -->|"passaggio"| P4
  A3["📄 bozze plan.md + userstory-spec.md<br/>nessuna approvazione"]:::file -->|"passaggio"| P4
  subgraph BRANCH["FEATURE BRANCH feature/US-NNN-slug"]
    direction TB
    P4["④ Plan<br/>/sdd-plan-proposal<br/>task · bozze ADR · domande opzionali"]:::tl
    A4["📄 plan.md + bozze ADR<br/>aperti nell'editor"]:::file
    P5["⑤ Esecuzione ×N ∥<br/>/sdd-execute<br/>sdd-developer"]:::ai
    P6["⑥ Verifica (indipendente)<br/>sdd-verifier · max 3 iterazioni"]:::ai
    P7["⑦ Review di chiusura<br/>/sdd-closure"]:::tl
    A7["📄 closure-report.md<br/>aperto nell'editor"]:::file
    P8["⑧ Consolidate<br/>/sdd-consolidate"]:::ai
    P4 --> A4 -->|"approvi"| P5
    A4 -.->|"sprint: attivo, oppure chiudi + apri il prossimo"| SPR
    P6 -.->|"subtask Done → snapshot burndown"| SPR
    P5 --> P6
    P6 -->|"FAIL → fix"| P5
    P6 -->|"PASS globale"| P7 --> A7
    A7 -->|"modifiche richieste: rework"| P5
    A7 -->|"approvi"| P8
  end
  P8 --> M[("👤 fai il merge su main")]:::tl
  classDef tl fill:#EEF2FF,stroke:#6366F1,color:#111
  classDef ai fill:#ECFDF5,stroke:#10B981,color:#111
  classDef file fill:#FFF7ED,stroke:#F97316,color:#111
```

| # | Fase | Chi | Prompt che la avvia | Comando manuale | Cosa leggi e approvi |
|---|------|-----|---------------------|-----------------|----------------------|
| 1 | Setup / upgrade del kit | 🤖 | `Esegui @SETUP_PROMPT.it.md` | uguale | — |
| 2 | Bootstrap *(solo prima user story)* | 👤 | *"Imposta il progetto: …"* in plan mode | `/sdd-bootstrap` | — *(solo bozze: l'unica approvazione è nella Fase 4)* |
| 3 | Intervista della user story | 👤 | *"Aggiungi la feature X"* (o scegli un'idea) in plan mode | `/sdd-interview` | — *(solo bozze: l'unica approvazione è nella Fase 4)* |
| 4 | Plan | 👤 | *"Procedi con il plan"* | `/sdd-plan-proposal` **`plan.md` completo (recap, design, task, rischi) + bozze ADR: l'unico gate di approvazione** |
| 5 | Esecuzione | 🤖 | *"Esegui il plan"* | `/sdd-execute` | — |
| 6 | Verifica | 🤖 | (dentro l'esecuzione) | dentro `/sdd-execute` | `changelog.md` (informativo) |
| 7 | Review di chiusura | 👤 | *"Presenta la review di chiusura"* | `/sdd-closure` | `closure-report.md` |
| 7b | Rework *(se chiedi modifiche)* | 🤖 | descrivi le modifiche | `/sdd-execute` (rework) → `/sdd-closure` | `closure-report.md` aggiornato |
| 8 | Consolidate | 🤖 | *"Consolida"* dopo l'approvazione | `/sdd-consolidate` | — |
| — | Cattura idee *(in ogni momento)* | 👤 | *"Aggiungi idea: …"* | `/sdd-idea` | `SPRINTS.md` (tabella Backlog) |
| — | Apertura / chiusura sprint *(in ogni momento)* | 👤 | *"Chiudi lo sprint"* | `/sdd-sprint close` | `SPRINTS.md`, `docs/sprints/S<N>.md` |
| — | Merge | 👤 | — | `git merge --no-ff feature/US-NNN-<slug>` | — |

---

## 🏁 Sprint, idee e burndown
Tutto vive su Backlog.md, con le sole entità native: **milestone = sprint · task padre = user story · subtask = task**. Le idee sono task nello stato `Backlog`.

```mermaid
flowchart LR
  I["💡 Idea<br/>task · stato Backlog<br/>nessuna milestone"] -->|"intervista + plan approvato<br/>convertita sul posto"| C
  subgraph S["🏁 Milestone: Sprint N"]
    C["📘 Task padre = user story<br/>US-NNN · titolo"] --> T1["🔹 subtask = task<br/>US-NNN · Scaffold"]
    C --> T2["🔹 subtask = task<br/>US-NNN · Feature"]
    C --> T3["🔹 subtask<br/>US-NNN · Verifica & chiusura"]
  end
  S -->|"/sdd-sprint close<br/>non Done → sprint successivo"| S2["🏁 Sprint N+1"]
```

**Stati dei task** (colonne di Backlog.md):
```mermaid
stateDiagram-v2
  [*] --> Backlog: /sdd-idea
  Backlog --> ToDo: plan approvato (idea → user story)
  ToDo --> InProgress: il developer inizia
  InProgress --> InReview: developer finito
  InReview --> Done: PASS del verifier
  InReview --> InProgress: FAIL o rework
  Done --> [*]
  state "To Do" as ToDo
  state "In Progress" as InProgress
  state "In Review" as InReview
```
Il task padre è `In Progress` dalla Fase 5 e `Done` al consolidate; i subtask seguono il diagramma.

| Vuoi… | Fai |
|-------|-----|
| parcheggiare un'idea | `/sdd-idea <testo>` · oppure *"non ora, parcheggiala"* all'inizio dell'intervista di una user story |
| tenere in ordine le idee | `/sdd-idea list` · `prio TASK-N High` · `move TASK-N 500` · `drop TASK-N` (archiviata, reversibile) |
| avviare una user story da un'idea | avvia l'intervista (`/sdd-interview`): Claude elenca le idee e ne scegli una |
| collocare una user story in uno sprint | te lo chiede a ogni nuova user story: **sprint attivo** · oppure **chiudilo e apri il prossimo** |
| vedere stato, burndown e avanzamento | `SPRINTS.md` (root) · `docs/sprints/S<N>.md` · `docs/ROADMAP.md` · `backlog board` · `backlog browser` |
| chiudere uno sprint a mano | `/sdd-sprint close` |

**Regole**
- Lo **Sprint 1** si apre con il bootstrap (US-001); la data di fine viene chiesta, è opzionale.
- La **chiusura di uno sprint** porta in automatico nel nuovo sprint ogni task padre e subtask non `Done`; quelli `Done` restano nello sprint chiuso, che viene archiviato e congelato.
- **Unità del burndown** = subtask non `Done`, per sprint, anche per quello in corso. Backlog.md non salva la data di completamento, quindi a ogni cambio di stato (subtask Done, scope aggiunto, carry-over) si aggiunge una riga di snapshot a `docs/sprints/S<N>.csv`.
- Cattura di idee e operazioni di sprint restano **non committate** fino al primo commit `feat` della user story successiva (mai commit su `main`).
- `SPRINTS.md` e `docs/sprints/*` sono **generati** da `.claude/kit/scripts/sdd-sprints.mjs`: non modificarli mai a mano.

`SPRINTS.md` (estratto, illustrativo):
```markdown
## Backlog (idee, non ancora user story)
| Task   | Idea                      | Priorità | Label |
|--------|---------------------------|----------|-------|
| TASK-9 | Esporta prenotazioni (CSV) | High     | idea  |

## Sprint
| Sprint                         | Stato  | Inizio     | Fine       | Storie done/totale | Task done/totale |
|--------------------------------|--------|------------|------------|--------------------|------------------|
| [Sprint 2](docs/sprints/S2.md) | Attivo | 2026-12-21 | 2027-01-03 | 0/1                | 1/4              |
| [Sprint 1](docs/sprints/S1.md) | Chiuso | 2026-12-07 | 2026-12-20 | 1/1                | 5/5              |
```
Burndown in `docs/sprints/S2.md` (lo mostrano le anteprime di GitHub e di VS Code recenti; la tabella degli snapshot è il fallback):
```mermaid
xychart-beta
  title "Sprint 2 burndown · subtask rimanenti"
  x-axis ["12-21", "12-22", "12-23", "12-24", "12-25", "12-26", "12-27"]
  y-axis "subtask" 0 --> 4
  line [4, 3.33, 2.67, 2, 1.33, 0.67, 0]
  line [4, 4, 3]
```
Subito sotto il burndown, `docs/sprints/S2.md` (e il blocco *Sprint attivo · avanzamento* di `SPRINTS.md`) mostra due grafici di avanzamento: una **torta** dei task chiusi vs aperti e un **bar chart** dei task per stato (uno sprint chiuso mostra *Done* vs *Riportati*):
```mermaid
pie showData title "Sprint 2 · task chiusi vs aperti"
  "Done" : 1
  "Aperti" : 3
```
```mermaid
xychart-beta
  title "Sprint 2 · task per stato"
  x-axis ["To Do", "In Progress", "In Review", "Done"]
  y-axis "task" 0 --> 2
  bar [1, 1, 1, 1]
```

---

## 📊 Compatibilità con Backlog.md e pagine di tracking
Il kit non inventa un tracker: la cartella `backlog/` è **[Backlog.md](https://github.com/MrLesk/Backlog.md) nativo** (task e milestone come file markdown, stati in `backlog/config.yml`). Tutto ciò che il kit scrive è una normale entità di Backlog.md, quindi puoi aprire gli stessi dati con gli strumenti di Backlog.md in qualsiasi momento; le pagine generate dal kit sono una vista in sola lettura sopra di essi.

| Vuoi vedere… | Dove | Note |
|--------------|------|------|
| il **backlog di idee** e l'indice degli sprint | `SPRINTS.md` (root) | idee = task in `Backlog`; indice di tutti gli sprint; grafici di avanzamento dello sprint attivo |
| uno **sprint**: user story, task, burndown, avanzamento | `docs/sprints/S<N>.md` (+ snapshot `S<N>.csv`) | albero user story → task con icone di stato; linea burndown, torta e bar chart |
| la **roadmap**: ogni user story e a che punto è | `docs/ROADMAP.md` | una riga per user story: stato, branch, sprint, link alla sua documentazione |
| la **board** live | `backlog board` (terminale) · `backlog browser` (web UI) | viste native di Backlog.md degli stessi task |

Come restano aggiornate:
- `SPRINTS.md` e `docs/sprints/*` sono **generati** da `.claude/kit/scripts/sdd-sprints.mjs` a partire da `backlog task list --json` a ogni cambio di stato (subtask Done, apertura/chiusura sprint, idea aggiunta/scartata). Non modificarli mai a mano.
- `docs/ROADMAP.md` viene aggiornato dalla pipeline all'approvazione del plan e al consolidamento.
- Poiché la fonte di verità è Backlog.md, spostare un task sulla board (o modificarlo con la CLI `backlog`) viene recepito alla sincronizzazione successiva: lancia `/sdd-sprint report` per rigenerare le pagine.

---

## ⚡ Avvio rapido
Prerequisiti: **Node ≥ 18**, **git**, **Backlog.md CLI** (`npm i -g backlog.md`), Claude Code in VS Code (o altro IDE/terminale).

```bash
mkdir booking-api && cd booking-api
cp /percorso/a/specdriven-template/SETUP_PROMPT.it.md .        # kit inglese: SETUP_PROMPT.md
```
In Claude Code, dentro la cartella:
```text
Esegui @SETUP_PROMPT.it.md
```
Poi attiva il **plan mode** e descrivi il prodotto:
```text
Realizza una REST API per prenotare sale riunioni: crea, elenca e cancella prenotazioni.
```
Claude avvia l'intervista di bootstrap. Da qui segui [il ciclo completo](#-un-ciclo-completo-dal-progetto-vergine-alla-user-story-chiusa).

---

## 🧭 Un ciclo completo: dal progetto vergine alla user story chiusa
Due strade portano allo stesso risultato: **a prompt** (linguaggio naturale, Claude sceglie la skill) o **con comandi manuali** (digiti ogni `/skill`). Questa sezione segue la strada a prompt; la [successiva](#-lo-stesso-ciclo-con-i-comandi-manuali) elenca i comandi.

> **Tempo di lettura** — ogni file che Claude apre nell'editor inizia con `⏱ Reading time: ~N min` (parole ÷ 200). Plan ≤ ~2 pagine, review di chiusura ≤ ~2 pagine, tabelle di design ≤ ~1 pagina.

### Passo 1 · Setup del kit (una volta per progetto)
```text
Tu:     Esegui @SETUP_PROMPT.it.md
Claude: modalità install · preflight git/node/backlog · scrive CLAUDE.md, .claude/** · commit "chore: bootstrap sdd kit" su main
```

### Passo 2 · Bootstrap — la user story di setup del progetto (US-001)
Plan mode attivo (sola lettura), Profile ancora `UNSET`.
```text
Tu:     Realizza una REST API per prenotare sale riunioni: crea, elenca e cancella prenotazioni.
Claude: (sdd-bootstrap) greenfield rilevato. Intervista un blocco alla volta, opzioni con trade-off:
        F · Funzionale     attori, casi d'uso, regole di business, out of scope
        T · Tecnico        linguaggio, framework, strategia di test, lint, CI, error model
        A · Architetturale stile, topologia, layout, regole di dipendenza, persistenza
```
A intervista chiusa Claude:
1. prepara la bozza di design dello scaffolding (`sdd-architect`);
2. esce dal plan mode e apre il branch **`feature/US-001-project-setup`**;
3. scrive `docs/userstories/US-001-project-setup/plan.md` e `userstory-spec.md` come bozze;
4. **non chiede nulla**: passa direttamente al Passo 4, dove il plan completo (design incluso) si apre nel tuo editor per l'unica approvazione.

### Passo 3 · Intervista della user story (ogni user story successiva)
Plan mode attivo, Profile `SET`.
```text
Tu:     Aggiungi la ricerca di disponibilità delle sale.        (oppure: scegli un'idea dal Backlog — Claude le elenca prima)
Claude: (sdd-interview) intake con sdd-explorer, poi intervista F → T → A, ogni risposta confermata, nulla assunto.
        Sprint: colloca nello Sprint 1 (attivo) · oppure chiudilo e apri lo Sprint 2 (il lavoro non finito viene riportato avanti).
        A fine intervista: bozza di design → branch feature/US-002-availability-search → plan.md + userstory-spec.md scritti come bozze (nessuna approvazione).
```
Cosa leggi in `plan.md` in questo momento:

| § | Contenuto |
|---|-----------|
| 0 | Sintesi per il TL: **Funzionale · Architetturale · Tecnico** (≤ 5 righe ciascuno) |
| 2 | Decision Log (ogni riga con fonte `TL` o `TL-confermato`) |
| 5 | Change set: **file → classe → metodo con firma completa → collocazione → abstract** |
| 6 | Test plan: file, classe e metodo di test, AC |

### Passo 4 · Plan
```text
Tu:     Procedi con il plan.
Claude: (sdd-plan-proposal) può farti alcune domande sulla definizione dei task (flag, rollout, opzioni ADR), poi completa plan.md:
        bozze ADR · task in wave parallele (≤ ~400 LOC, ≤ ~10 file, 1 concern ciascuno) · rischi · out of scope
        → plan.md (design incluso) e bozze ADR aperti nell'editor
Tu:     Approva.   (oppure: "rinomina Slot in TimeSlot" → plan aggiornato, task ri-derivati, plan riaperto per intero)
Claude: plan → Approved · task padre "US-002 · …" nello Sprint 1 (l'idea, se c'è, convertita sul posto) + un subtask per ogni task del plan · ROADMAP aggiornata
```

### Passi 5–6 · Esecuzione e verifica
```text
Tu:     Esegui il plan.
Claude: (sdd-execute) wave 1: un sdd-developer per task, file disgiunti, in parallelo
        ogni task → sdd-verifier (agent separato): PASS → Done (+ snapshot burndown) · FAIL → fix e nuova verifica (max 3, poi ti chiede)
        tutti i task Done → verifica GLOBALE (build, lint, test completi, matrice AC → test, diff vs change set)
        commit  feat(US-002): availability search     · changelog.md aperto a titolo informativo
```

### Passo 7 · Review di chiusura
```text
Tu:     Presenta la review di chiusura.
Claude: (sdd-closure) scrive closure-report.md e lo apre. In chat: verdetto di 5 righe.
```
Il report: sintesi Funzionale · Architetturale · Tecnica, tabella AC → test, quality gate e il **change set eseguito** (`file · classe · metodo — firma · abstract · conforme ✓/Δ`), più una checklist di *verifica finale del TL* (build, lint, test, `git diff main...HEAD --stat`).

Le tue scelte: **Approva** · **Richiedi modifiche** (→ rework sullo stesso branch, commit `fix(US-002): rework R1 …`, report riaperto come R1) · **Sospendi**.

### Passo 8 · Consolidate e merge
```text
Tu:     Consolida.
Claude: (sdd-consolidate) spec, ADR, changelog → docs/ · ROADMAP · README · task padre Done · burndown · commit docs(US-002): consolidate
Tu:     git switch main && git merge --no-ff feature/US-002-availability-search     # Claude non fa mai merge
```

---

## 🎮 Lo stesso ciclo con i comandi manuali
Le skill si digitano come `/nome`; gli agent si chiedono in linguaggio naturale. Passa al passo successivo solo quando il precedente ha prodotto il suo output.

| Passo | Digiti | Modalità | Cosa succede | Output da controllare |
|-------|--------|----------|--------------|-----------------------|
| 1 | `Esegui @SETUP_PROMPT.it.md` | — | install o upgrade del kit | commit su `main` |
| 2 | attiva plan mode → `/sdd-bootstrap` | plan mode | intake + intervista di setup F → T → A; a fine intervista: `ExitPlanMode`, branch `feature/US-001-project-setup`, bozze | `plan.md` (Profile, recap, design scaffolding), `userstory-spec.md` |
| 3 | attiva plan mode → `/sdd-interview` | plan mode | scelta dell'idea, intake + intervista della user story F → T → A + bozza di design, collocazione nello sprint; a fine intervista: `ExitPlanMode`, branch `feature/US-NNN-<slug>`, bozze | `plan.md`, `userstory-spec.md` |
| 4 | `/sdd-plan-proposal` | branch | domande (opz.), task, bozze ADR; all'approvazione parte `/sdd-userstory-init` §B | `plan.md`, `adr/ADR-*.md` |
| 4b | `/sdd-userstory-init` | branch | solo se vuoi lanciarlo a mano: plan `Approved`, sprint applicato, task padre + subtask, ROADMAP | `backlog board`, `SPRINTS.md` |
| 5 | `/sdd-execute` | branch | wave di `sdd-developer`; ogni task passa a `sdd-verifier` | codice, test |
| 6 | *(dentro `/sdd-execute`)* · a mano: *"usa sdd-verifier sul task TASK-3"* | branch | PASS/FAIL per task, poi verifica GLOBALE, commit `feat(US-NNN)` | `changelog.md` |
| 7 | `/sdd-closure` | branch | file di review di chiusura + domanda di approvazione | `closure-report.md` |
| 7b | descrivi le modifiche → `/sdd-execute` → `/sdd-closure` | branch | round di rework R<n>, commit `fix(US-NNN): rework R<n>` | `closure-report.md` aggiornato |
| 8 | `/sdd-consolidate` | branch | docs consolidati, commit `docs(US-NNN): consolidate` | `docs/`, `ROADMAP.md` |
| 9 | `git switch main && git merge --no-ff feature/US-NNN-<slug>` | main | il merge lo fai **tu** | — |

Non digiti mai `ExitPlanMode`, la creazione del branch o le approvazioni: le fanno le skill, e tu rispondi alla domanda che segue il file aperto.

**Comandi di supporto (in qualsiasi momento)**

| Comando | Cosa fa |
|---------|---------|
| `/sdd-idea <testo>` · `list` · `prio` · `move` · `drop` | backlog di idee (stato `Backlog`) |
| `/sdd-sprint` · `open` · `close` · `report` | stato dello sprint, apertura, chiusura con carry-over, rigenerazione dei docs di burndown |
| `backlog task list --plain -l us-NNN` | stato del task padre e dei subtask della user story |
| `backlog board` · `backlog browser` | avanzamento visuale |
| `/backlog-md` | convenzioni di tracciamento dei task |
| `/sdd-kit-evolve` | modifica la pipeline stessa |
| `/sdd-setup-prompt` · `--check` | rigenera / verifica `SETUP_PROMPT.md` |

> **Resume**: su un branch `feature/US-*` Claude legge `plan.md` (`Draft` → torna a plan proposal/approvazione, `Approved` → esecuzione) e il task padre e i subtask della user story, e riprende da dove eri rimasto.

---

## 🚀 Installare il kit su un nuovo progetto
```bash
mkdir booking-api && cd booking-api
cp /percorso/a/specdriven-template/SETUP_PROMPT.it.md .        # kit inglese: SETUP_PROMPT.md
```
```text
Esegui @SETUP_PROMPT.it.md
```

| Passo | Azione |
|-------|--------|
| Modalità | `.claude/kit/VERSION` assente → **install** |
| Preflight | verifica `git`, `node >= 18`, `backlog`; chiede prima di installare la CLI Backlog.md |
| Scrittura | crea `CLAUDE.md`, `.claude/agents`, `.claude/skills`, `.claude/kit` verbatim (un `CLAUDE.md` esistente non del kit finisce negli Override §9) |
| Setup | `node .claude/kit/setup.mjs`: `git init`, `backlog init`, scheletro docs, `.gitignore` |
| Verifica | `node .claude/kit/build-setup-prompt.mjs --check` → exit 0 |
| Commit | `chore: bootstrap sdd kit` su `main` (l'unico commit ammesso su `main`) |
| Report | tabella dei file aggiunti, versione, prossimo passo: *plan mode + `/sdd-bootstrap`* |

Progetto esistente (brownfield)? Stessi passi: l'intervista di bootstrap parte da ciò che `sdd-explorer` rileva, ogni fatto proposto come `(Detected)` e mai applicato senza la tua risposta.

---

## 🔄 Aggiornare il kit in un progetto
Da usare quando esiste un nuovo `SETUP_PROMPT.it.md` (es. v2.1.0 → v2.2.0). **Profile (§2)** e **Override (§9)** vengono preservati.

```bash
git status                                                       # il working tree deve essere pulito
cp /percorso/a/specdriven-template/SETUP_PROMPT.it.md .          # sovrascrivi il vecchio file nella root
```
```text
Esegui @SETUP_PROMPT.it.md
```

| Passo | Azione |
|-------|--------|
| Modalità | versione installata < versione del bundle → **upgrade** (uguale o superiore: si ferma e riporta) |
| Branch | `kit/upgrade-v2.2.0` da `main`, mai su `main` |
| Scrittura | sovrascrive ogni file del kit; **preserva** i blocchi `SDD:PROFILE` e `SDD:OVERRIDES` di `CLAUDE.md` |
| Migrazione | applica al tuo Profile le sezioni `### Migration` di `KIT_CHANGELOG.md`; un valore non mappabile viene chiesto, mai indovinato |
| File rimossi | elenca i file del kit non più nel bundle e chiede prima di eliminarli; non tocca mai skill e agent non del kit |
| Verifica · Commit | `--check` exit 0 → `chore(kit): upgrade to v2.2.0` sul branch |
| Report | tabella dei file A/M/D, versione da → a, estratto del changelog |

Poi il merge lo fai **tu**: `git switch main && git merge kit/upgrade-v2.2.0`. Upgrade a user story in corso? Fallo sul branch della user story: le nuove regole valgono dalla fase successiva.

---

## 🔧 Manutenzione del kit in questo repository
Questo repo (`specdriven-template`) è la **fonte di verità** del kit. I progetti lo ricevono tramite `SETUP_PROMPT`.

**Cambiare il modo di lavorare** (in qualsiasi momento):
```text
Tu:     d'ora in poi il loop dev ⇄ verifier ammette 5 iterazioni
Claude: (sdd-kit-evolve) Scope?  Evoluzione del kit · Override di progetto · Una tantum
```

| Scope | Scritto in | Nel bundle | Bump di versione |
|-------|-----------|------------|------------------|
| **Evoluzione del kit** (regola generale) | `CLAUDE.md` §0–§8, §10 e `.claude/**` | sì | sì |
| **Override di progetto** | solo `CLAUDE.md` §9 | no | no |
| **Una tantum** | niente | no | no |

Per un'evoluzione del kit Claude mostra una tabella di delta (`file · sezione · op · abstract`), tu approvi, poi la applica. Bump: **MAJOR** state machine o formato degli artefatti incompatibili · **MINOR** nuova skill, agent, fase o sezione · **PATCH** testo.

**Checklist di rilascio, a mano o via `/sdd-kit-evolve`:**
```bash
git switch main && git switch -c kit/<slug>                 # oppure resta sul branch della user story attiva
# 1. modifica CLAUDE.md §0–§8,§10 / .claude/skills / .claude/agents / .claude/kit/templates
echo "2.3.0" > .claude/kit/VERSION                          # 2. bump
# 3. aggiungi "## v2.3.0 — YYYY-MM-DD" in cima a .claude/kit/KIT_CHANGELOG.md (Added / Changed / Removed / Migration)
node .claude/kit/build-setup-prompt.mjs                     # 4. rigenera SETUP_PROMPT.md (valida i riferimenti a skill/agent)
node .claude/kit/build-setup-prompt.mjs --check             # 5. deve restituire exit 0
# 6. aggiorna a mano SETUP_PROMPT.it.md e README.it.md (il kit italiano è mantenuto a parte)
git add -A && git commit -m "chore(kit): v2.3.0 <sintesi>"  # 7. un solo commit, poi il merge lo fai tu
```
Release: tagga il commit mergiato su `main` (`git tag vX.Y.Z && git push origin vX.Y.Z`); `.github/workflows/release-setup.yml` pubblica una GitHub Release con `SETUP_PROMPT.md` e `SETUP_PROMPT.it.md` come asset.

Distribuzione: copia il nuovo `SETUP_PROMPT.it.md` in ogni progetto ed esegui l'[upgrade](#-aggiornare-il-kit-in-un-progetto).

| Comando | Cosa fa |
|---------|---------|
| `/sdd-kit-evolve` | modifica la pipeline (delta → approvazione → applicazione → bump → bundle) |
| `/sdd-setup-prompt` | rigenera `SETUP_PROMPT.md` |
| `/sdd-setup-prompt --check` | verifica che il bundle sia allineato |

> `SETUP_PROMPT.md` è generato e deterministico (azzera §2 e §9). `SETUP_PROMPT.it.md` e `README.it.md` sono mantenuti a mano.

---

## 🧪 Esempio svolto
*Illustrativo: progetto, nomi e risposte sono inventati.* Obiettivo: una piccola REST API per prenotare sale riunioni.

**Intervista di bootstrap** (un blocco per round, `AskUserQuestion`, nulla assunto)

| Blocco | Domanda (estratto) | Tua risposta |
|--------|--------------------|--------------|
| F | Attori? Regole chiave? | dipendente, admin · nessuna prenotazione sovrapposta per sala |
| T | Linguaggio, framework, test? | TypeScript 5 · Fastify · Vitest, test-after, `*.test.ts` accanto al codice |
| A | Stile e layout? Dipendenze? | monolite modulare a livelli · `api / domain / infra` · `api → domain`, `infra → domain`, `domain → ∅` |

**Cosa si apre nel tuo editor** (`plan.md`, estratto)
```markdown
# US-001 · Project setup — Plan
⏱ Reading time: ~4 min

## 0. Sintesi per il TL
| Asse          | Cosa cambia e perché |
|---------------|----------------------|
| Funzionale    | crea / elenca / cancella prenotazioni · nessuna sovrapposizione · out of scope: auth |
| Architetturale | monolite modulare a livelli · il domain non ha dipendenze |
| Tecnico       | TypeScript 5 / Fastify / Vitest · error model: tipo Result |

## 5. Change set (design, vincolante dopo l'approvazione del plan)
| # | File | Op | Classe | Collocazione | Metodo — firma | Abstract |
|---|------|----|--------|--------------|----------------|----------|
| 1 | src/domain/booking-service.ts | A | BookingService | domain / service | create(input: NewBooking): Result<Booking, BookingError> | rifiuta le sovrapposizioni, persiste via port |
| 2 | src/infra/booking-repository.ts | A | BookingRepository | infra / adapter | findOverlapping(room: RoomId, slot: Slot): Promise<Booking[]> | query per sala e fascia oraria |
```
Rispondi *"rinomina `Slot` in `TimeSlot`"* → il plan viene aggiornato e riaperto → *Approva*.

**Esecuzione e chiusura**: wave di `sdd-developer` su file disgiunti, `sdd-verifier` indipendente su ogni task, verifica globale, commit `feat(US-001): project setup`. La review di chiusura si apre come `closure-report.md`:
```text
⏱ Reading time: ~5 min
Verdetto: verifica globale PASS · Decisione richiesta: verifica finale
Funzionale     · prenotazioni creabili, elencabili, cancellabili; sovrapposizioni rifiutate (AC-1..AC-4 ✓)
Architetturale · regole di dipendenza ✓ · ADR-0001..0003 proposti
Tecnico        · build ✓ lint ✓ test 24/24 · coverage 87%
```
Scegli **Approva** → consolidate → fai il merge. La richiesta successiva ("aggiungi la ricerca di disponibilità delle sale") avvia `US-002` con lo stesso flusso, senza bootstrap: il Profile ora è `SET`.

**Sprint nello stesso esempio**: il bootstrap ha aperto lo `Sprint 1` (data di fine chiesta) e creato il task padre `US-001 · Project setup` con i suoi subtask. Prima di US-002 hai scritto `/sdd-idea Esporta le prenotazioni in CSV` (TASK-9, stato `Backlog`). All'intervista di US-002 Claude chiede *"Colloca nello Sprint 1 (attivo) · Chiudi lo Sprint 1 e apri lo Sprint 2"*; se lo chiudi, i subtask non finiti passano allo Sprint 2 e `SPRINTS.md` mostra lo Sprint 1 come *Chiuso* con il suo burndown congelato.

---

## 🧱 Il Project Profile
Il kit non prescrive architettura, approccio di modellazione né ordine dei test. Le tue risposte al bootstrap diventano il **Project Profile** (`CLAUDE.md` §2): linguaggio, framework, `architecture` (stile, topologia, ruoli degli elementi, layout dei package, regole di dipendenza), `test_strategy` (ordine, tipi, layout, naming, coverage), `commands` (build, test, lint), error model, CI. Developer, verifier e architect lo rispettano; il verifier controlla le `dependency_rules` a ogni verifica globale.

---

## 📏 Regole del gioco
| Area | Regola |
|------|--------|
| **Git** | un branch per user story `feature/US-NNN-<slug>`; **mai merge su `main`, mai push** salvo tua richiesta; i subagent non committano; le bozze restano non committate fino al primo commit `feat`; una user story annullata viene scartata |
| **Commit** | `feat(US-NNN)` al primo PASS globale · `fix(US-NNN): rework R<n>` · `docs(US-NNN): consolidate` · `chore(kit)` |
| **Quality gate** | dev ⇄ verifier max 3 iterazioni · un task è Done solo con PASS del verifier · il design approvato è vincolante (una deviazione è `BLOCKED` e torna da te) |
| **Review budget** | per task ≤ ~400 LOC · ≤ ~10 file · 1 concern |
| **Budget dei documenti** | plan ≤ ~2 pagine · round di design ≤ ~1 pagina · chiusura ≤ ~2 pagine · altri report ≤ ~1 schermata |
| **Tempo di lettura** | `⏱ Reading time: ~N min` alla riga 2 di ogni `.md` aperto nell'editor (`ceil(parole / 200)`), ricalcolato a ogni revisione |
| **Formato** | ogni proposta è organizzata **Funzionale · Architetturale · Tecnico**, seguita da una tabella `file / classe / metodo · firma completa · abstract` |
| **ID** | `US-NNN` · `FR-<US>-<n>` · `NFR-<US>-<n>` · `AC-<n>` · `ADR-NNNN` (`Proposed → Accepted → Superseded`) |
| **Backlog** | milestone `Sprint N` = sprint · task padre `US-NNN` = user story · subtask = task (con il proprio `-m`) · idea = stato `Backlog` · stati `Backlog → To Do → In Progress → In Review → Done` |
| **Docs di sprint** | `SPRINTS.md`, `docs/sprints/S<N>.{md,csv}` sono generati, mai modificati a mano; idee e operazioni di sprint restano non committate fino al prossimo commit `feat` |

---

## 📁 Struttura del kit
```text
CLAUDE.md                      # regole, state machine, Project Profile, override
SETUP_PROMPT.md                # bundle autosufficiente per installare/aggiornare il kit (EN)
SETUP_PROMPT.it.md             # stesso bundle, kit italiano
README.md · README.it.md       # questo file, in inglese e in italiano
.github/workflows/release-setup.yml   # tag v* su main → GitHub Release con i due setup prompt (solo repo)
SPRINTS.md                     # (generato nel tuo progetto) backlog di idee + indice sprint
.claude/
  agents/   sdd-explorer · sdd-architect · sdd-developer · sdd-verifier · sdd-doc-keeper
  skills/   sdd-bootstrap · sdd-interview · sdd-design-review (interna) · sdd-plan-proposal · sdd-userstory-init
            sdd-execute · sdd-closure · sdd-consolidate · sdd-idea · sdd-sprint · backlog-md · sdd-kit-evolve · sdd-setup-prompt
  kit/      VERSION · KIT_CHANGELOG.md · setup.mjs · build-setup-prompt.mjs
            scripts/sdd-sprints.mjs      # genera SPRINTS.md e docs/sprints/
            templates/{userstory,project,report}
docs/userstories/US-NNN-<slug>/   # plan.md · userstory-spec.md · adr/ · changelog.md · closure-report.md
docs/sprints/                  # S<N>.md (storie, task, burndown) · S<N>.csv (snapshot), generati
```

**Skill ↔ agent** (una skill è una procedura, un agent è un lavoratore con strumenti limitati):
```mermaid
flowchart LR
  subgraph Skill
    s1[sdd-bootstrap · sdd-interview]
    s2[sdd-design-review · interna]
    s3[sdd-plan-proposal]
    s4[sdd-userstory-init]
    s5[sdd-execute]
    s6[sdd-closure]
    s7[sdd-consolidate]
    s8[sdd-idea · sdd-sprint]
  end
  subgraph Agent
    a1[sdd-explorer<br/>sola lettura]
    a2[sdd-architect<br/>sola lettura]
    a3[sdd-developer<br/>scrive codice]
    a4[sdd-verifier<br/>non modifica il codice]
    a5[sdd-doc-keeper<br/>scrive docs]
  end
  s1 -.-> a1
  s1 --> a2
  s2 --> a2
  s3 --> a2
  s4 --> a5
  s5 --> a3
  s5 --> a4
  s7 --> a5
  s8 --> sc[sdd-sprints.mjs<br/>genera SPRINTS.md · burndown]
  s5 -.-> sc
```

---

## ❓ FAQ
<details><summary><b>Il file non si è aperto nell'editor.</b></summary>

Claude usa `code -r <file>`. Se la CLI `code` non è nel PATH, stampa il percorso: aprilo a mano e rispondi alla domanda come al solito.
</details>

<details><summary><b>Perché il branch compare solo dopo l'intervista?</b></summary>

L'intervista gira in plan mode (sola lettura, sicuro per esplorare). Quando si chiude, Claude esce dal plan mode, apre il feature branch e scrive i file, così approvi documenti veri invece di testo in chat.
</details>

<details><summary><b>Ho rifiutato il plan. E ora?</b></summary>

Descrivi le modifiche. Vengono applicate alla lettera, il tempo di lettura viene ricalcolato e l'intero file viene riaperto. Nessun limite di iterazioni. Le modifiche al design fanno ri-derivare all'architect task e bozze ADR coinvolti, poi l'intero plan viene riaperto.
</details>

<details><summary><b>Annullo una user story a metà.</b></summary>

Le bozze non sono committate: scarta il branch e `docs/userstories/US-NNN-*`. Dopo il primo commit `feat`, elimina il branch tu con `git branch -D`.
</details>

<details><summary><b>Posso cambiare una regola solo per il mio progetto?</b></summary>

Sì: di' *"d'ora in poi …"* — viene registrata in `CLAUDE.md` §9 e sopravvive agli upgrade. Vedi [Manutenzione del kit](#-manutenzione-del-kit-in-questo-repository) per gli scope.
</details>

<details><summary><b>Una user story attraversa due sprint.</b></summary>

Quando chiudi uno sprint, il task padre e i suoi subtask non finiti passano al successivo; i subtask già `Done` restano nello sprint chiuso, così il burndown di ogni sprint resta veritiero. Se una user story è in corso, chiudi lo sprint dal branch di quella user story (Backlog.md legge solo la working copy corrente).
</details>

<details><summary><b>Perché `SPRINTS.md` non viene committato quando aggiungo un'idea?</b></summary>

Il kit non committa mai su `main`. Gli aggiornamenti di idee e sprint restano nel working tree e confluiscono nel primo commit `feat(US-NNN)` della user story successiva.
</details>

<details><summary><b>L'upgrade dice "uguale o superiore, fermato".</b></summary>

Il progetto ha già quella versione del kit o una più recente. Confronta `.claude/kit/VERSION` con l'intestazione di `SETUP_PROMPT.it.md`.
</details>

---

## 🤝 Contributing
Le modifiche al kit passano da `/sdd-kit-evolve` su un branch `kit/<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · merge su `main` solo dopo l'approvazione del tech lead · mantieni allineati `SETUP_PROMPT.it.md` e `README.it.md`.
