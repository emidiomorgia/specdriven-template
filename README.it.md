<div align="center">

# specdriven-demo

**Pipeline Spec-Driven Development per Claude Code: dal plan mode dell'IDE al feature branch verificato, con traccia completa su Backlog.md.**

[![Workflow](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-pipeline)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-agents%20%2B%20skills-D97757)](#-kit-structure)
[![Backlog.md](https://img.shields.io/badge/tasks-Backlog.md-0A7EA4)](https://github.com/MrLesk/Backlog.md)
[![Stack](https://img.shields.io/badge/stack-agnostic-555)](#-installare-il-kit-su-un-nuovo-progetto)

[Pipeline](#-pipeline) · [Installa](#-installare-il-kit-su-un-nuovo-progetto) · [Aggiorna](#-aggiornare-il-kit-da-un-file-aggiornato) · [Evolvi](#-evolvere-il-kit) · [Manuale](#-esecuzione-manuale-passo-passo) · [Esempio](#-esempio-dal-setup-alla-prima-change) · [Kit structure](#-kit-structure)

🌐 [English](README.md) · **Italiano**

</div>

---

> **Stato progetto:** stack e architettura non ancora definiti. Verranno fissati da `CHG-001` (bootstrap) al primo plan, e questo README sarà rigenerato dal template di progetto.

## ✨ Features
- **Zero comandi**: la pipeline parte da una qualunque richiesta in plan mode.
- **Agnostica rispetto all'architettura**: nessuno stile, approccio di modellazione o ordine dei test predefinito; li definisce il tech lead al setup e vivono nel Project Profile.
- **Interview-first, nessuna assunzione**: un'intervista strutturata (funzionale → architetturale → tecnica) tramite domande nell'IDE; i fatti dedotti vengono solo proposti per conferma.
- **Design del tech lead**: il tech lead decide classi, metodi, firme, collocazione, classi e metodi di test prima del plan.
- **Plan da tech lead**: tabella obbligatoria file → classe → metodo con firma → collocazione → abstract, test plan e task in wave parallele.
- **Task reviewabili**: ogni task rispetta un review budget (LOC, file, 1 concern) misurato dal verifier, e viene verificato da un `sdd-verifier` indipendente; il tech lead approva una sola volta, alla chiusura.
- **Review leggibili**: plan, design e review di chiusura rientrano ciascuno in un budget di pagine e sono sempre divisi in **Funzionale · Architetturale · Tecnico**, con tabella file / classe / metodo (firma + abstract).
- **Agent paralleli**: explorer in fase di intake, developer su file set disgiunti, verifier indipendente.
- **Tracciabilità totale**: ogni iterazione dev ⇄ verifier è registrata come commento sui task di Backlog.md.
- **Git safe**: feature branch per change, commit minimi, **mai merge su `main`**.
- **Docs viventi**: change spec, ADR, plan e changelog per change, consolidati in spec, ADR e changelog generali più la roadmap.

## 🔁 Pipeline
Chi fa cosa: 👤 = decide il tech lead (tu) · 🤖 = esegue Claude. Ogni riquadro riporta la **skill** (comando manuale `/…`) e l'**agent**.

```mermaid
flowchart TD
  subgraph PM["① Bozza su branch: decidi tu"]
    direction TB
    R["👤 Richiesta<br/>(plan mode)"] --> E["🤖 Intake<br/>agent: sdd-explorer ×3 ∥<br/>ExitPlanMode"]
    E --> O["🤖 Apertura change<br/>skill: /sdd-change-init §A<br/>branch + bozza plan.md"]
    O --> I["👤 Intervista F/A/T<br/>skill: /sdd-interview · /sdd-bootstrap"]
    I --> DR["👤 Design review<br/>skill: /sdd-design-review<br/>agent: sdd-architect"]
    DR --> P["👤 Plan + sintesi F/A/T<br/>skill: /sdd-plan-proposal<br/>plan.md aperto nell'editor"]
    P -->|"rifiutato: tue modifiche"| P
  end
  subgraph EX["② Esecuzione: lavora Claude"]
    direction TB
    C["🤖 Change init §B<br/>skill: /sdd-change-init<br/>agent: sdd-doc-keeper"] --> D["🤖 Sviluppo ×N ∥<br/>skill: /sdd-execute<br/>agent: sdd-developer"]
    D --> V["🤖 Verifica (indipendente)<br/>agent: sdd-verifier"]
    V -->|"FAIL (max 3)"| D
    V -->|"PASS: task Done"| G["🤖 Verifica globale<br/>agent: sdd-verifier GLOBAL"]
  end
  subgraph CLS["③ Chiusura: approvi tu"]
    direction TB
    CL["👤 Review di chiusura F/A/T<br/>skill: /sdd-closure"]
    K["🤖 Consolidate<br/>skill: /sdd-consolidate<br/>agent: sdd-doc-keeper"]
    M[("👤 Merge manuale<br/>su main")]
    CL -->|approva| K --> M
  end
  P -->|approvato| C
  G --> CL
  CL -->|"modifiche richieste: rework R(n)"| D
```

| Fase | Comando manuale | Skill | Agent | Tu… |
|------|-----------------|-------|-------|-----|
| 0 Intake | descrivi la richiesta in plan mode | — | `sdd-explorer` ×3 ∥ | — (termina con `ExitPlanMode`) |
| 1 Intervista | `/sdd-change-init` §A, poi `/sdd-interview` (`/sdd-bootstrap` se il Profile è `UNSET`) | `sdd-change-init`, `sdd-interview`, `sdd-bootstrap` | main thread | rispondi, confermi il recap F/A/T nel `plan.md` aperto |
| 1b Design review | `/sdd-design-review` | `sdd-design-review` | `sdd-architect` | accetti o modifichi classi, metodi, test |
| 2 Plan | `/sdd-plan-proposal` | `sdd-plan-proposal` | `sdd-architect` (opz.) | approvi, o descrivi le modifiche (plan mostrato di nuovo) |
| 3 Change init | `/sdd-change-init` §B | `sdd-change-init` | `sdd-doc-keeper` | — |
| 4 Execute ⇄ Verify | `/sdd-execute` | `sdd-execute`, `backlog-md` | `sdd-developer` ×N ∥ ⇄ `sdd-verifier` | — |
| 5 Closure | `/sdd-closure` | `sdd-closure` | — | leggi il `closure-report.md` aperto; approvi, chiedi modifiche o sospendi |
| 5b Rework | `/sdd-execute` (rework) | `sdd-execute` | come fase 4 | rivedi la nuova review di chiusura |
| 6 Consolidate | `/sdd-consolidate` | `sdd-consolidate` | `sdd-doc-keeper` | merge a mano |

**Mappa skill ↔ agent** (una skill è una procedura, un agent è un esecutore con strumenti limitati):

```mermaid
flowchart LR
  subgraph Skill
    s1[sdd-interview · sdd-bootstrap]
    s2[sdd-design-review]
    s3[sdd-plan-proposal]
    s4[sdd-change-init]
    s5[sdd-execute]
    s6[sdd-closure]
    s7[sdd-consolidate]
  end
  subgraph Agent
    a1[sdd-explorer<br/>sola lettura]
    a2[sdd-architect<br/>sola lettura]
    a3[sdd-developer<br/>scrive codice]
    a4[sdd-verifier<br/>non modifica codice]
    a5[sdd-doc-keeper<br/>scrive docs]
  end
  s1 -.-> a1
  s2 --> a2
  s3 --> a2
  s4 --> a5
  s5 --> a3
  s5 --> a4
  s7 --> a5
```
Skill trasversali: `backlog-md` (convenzioni sui task), `sdd-kit-evolve` (modifica la pipeline), `sdd-setup-prompt` (rigenera il bundle).

## 🚀 Installare il kit su un nuovo progetto
Prerequisiti: Node >= 18, git, `npm i -g backlog.md`.

**1. Copia il file di setup** nella root del progetto (può essere una cartella vuota):
```bash
mkdir booking-api && cd booking-api
cp /percorso/del/kit/SETUP_PROMPT.it.md .        # kit in inglese: SETUP_PROMPT.md
```
**2. Apri Claude Code in quella cartella ed esegui:**
```text
Esegui @SETUP_PROMPT.it.md
```
**3. Cosa succede** (nessun plan, nessuna intervista: il setup di prodotto viene dopo):

| Passo | Azione |
|-------|--------|
| Modalità | `.claude/kit/VERSION` assente → **install** |
| Preflight | verifica `git`, `node >= 18`, `backlog`; chiede conferma prima di installare la CLI Backlog.md |
| Scrittura | crea `CLAUDE.md`, `.claude/agents`, `.claude/skills`, `.claude/kit` verbatim (un `CLAUDE.md` non-kit esistente viene spostato in §9 Override) |
| Setup | `node .claude/kit/setup.mjs`: `git init`, `backlog init`, scheletro docs, `.gitignore` |
| Verifica | `node .claude/kit/build-setup-prompt.mjs --check` → exit 0 |
| Commit | `chore: bootstrap sdd kit` su `main` (unico commit ammesso su `main`) |
| Report | tabella dei file aggiunti, versione, prossimo passo |

**4. Inizia a lavorare**: attiva il **plan mode** e descrivi la prima richiesta. Il Profile è `UNSET`, quindi il plan parte dal bootstrap (`CHG-001`). Vedi l'[esempio completo](#-esempio-dal-setup-alla-prima-change).

## 🔄 Aggiornare il kit da un file aggiornato
Si usa quando esce un nuovo `SETUP_PROMPT.it.md` (es. v1.5.1 → v1.6.0). Il tuo Profile (§2) e gli Override (§9) vengono preservati.

```bash
git status                                  # il working tree deve essere pulito
cp /percorso/del/nuovo/SETUP_PROMPT.it.md . # sovrascrivi il vecchio file nella root
```
```text
Esegui @SETUP_PROMPT.it.md
```

| Passo | Azione |
|-------|--------|
| Modalità | versione installata < versione del bundle → **upgrade** (uguale o superiore: si ferma e riporta lo stato) |
| Branch | `kit/upgrade-v1.6.0` creato da `main`, mai su `main` |
| Scrittura | sovrascrive ogni file del kit; **preserva** i blocchi `SDD:PROFILE` e `SDD:OVERRIDES` di `CLAUDE.md` |
| Migrazione | applica al tuo Profile le sezioni `### Migration` di `KIT_CHANGELOG.md`; un valore non mappabile si chiede, non si indovina |
| File rimossi | elenca i file del kit non più nel bundle e chiede conferma prima di cancellarli; non tocca skill e agent non-kit |
| Verifica · Commit | `--check` exit 0 → `chore(kit): upgrade to v1.6.0` sul branch |
| Report | tabella file A/M/D, versione da → a, estratto del changelog |

Poi il merge lo fai **tu**: `git switch main && git merge kit/upgrade-v1.6.0`. La pipeline non fa mai merge.

## 🧬 Evolvere il kit
Puoi cambiare il modo di lavorare in qualsiasi momento, anche a change in corso. Esempio: *"d'ora in poi il loop dev ⇄ verifier ammette 5 iterazioni"*.

```text
Tu:      d'ora in poi il loop dev ⇄ verifier ammette 5 iterazioni
Claude:  (skill sdd-kit-evolve) Scope?  · Evoluzione del kit (generale)  · Override di progetto  · Una tantum
Tu:      Override di progetto
```

| Scope | Dove si scrive | Nel bundle | Bump di versione |
|-------|----------------|-----------|------------------|
| **Evoluzione del kit** (regola generale) | `CLAUDE.md` §0–§8, §10 e `.claude/**` | sì | sì |
| **Override di progetto** | solo `CLAUDE.md` §9 | no | no |
| **Una tantum** | niente (solo sessione o change corrente) | no | no |

Per un'evoluzione del kit Claude mostra un delta, tu approvi, poi lo applica:

| # | File del kit | Sezione | Op | Abstract del delta |
|---|--------------|---------|----|--------------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | iterazioni massime 3 → 5 |
| 2 | `CLAUDE.md` | §7 | M | stesso limite nei quality gates |

Bump: **MINOR** (nuova skill, agent, fase o sezione) · **PATCH** (wording) · **MAJOR** (state machine o formato degli artefatti incompatibili).

Applicazione: branch `kit/<slug>` da `main` (o il branch della change attiva) → modifica dei file → bump di `VERSION` → voce in `KIT_CHANGELOG.md` → `/sdd-setup-prompt` rigenera il bundle → un solo commit `chore(kit): <sintesi>`. Per diffonderlo ad altri progetti copia lì il nuovo `SETUP_PROMPT.it.md` ed esegui l'[aggiornamento](#-aggiornare-il-kit-da-un-file-aggiornato).

| Comando | Cosa fa |
|---------|---------|
| `/sdd-kit-evolve` | modifica la pipeline |
| `/sdd-setup-prompt` | rigenera il bundle |
| `/sdd-setup-prompt --check` | verifica che il bundle sia allineato |

## 🎮 Esecuzione manuale passo-passo
La pipeline è di norma automatica. Per guidarla a mano esegui i passi **in quest'ordine**. Le skill si invocano con `/<nome>`; gli agent chiedendoli in linguaggio naturale (es. "usa sdd-explorer su ..."). Passa al passo successivo solo quando il precedente ha prodotto il suo output.

### Prima del plan (plan mode fino al passo 2; poi sul feature branch)
| Passo | Comando | Cosa fa | Output |
|-------|---------|---------|--------|
| 1 | descrivi la richiesta in plan mode | avvia la Fase 0 (intake) | — |
| 2 | agent `sdd-explorer` (fino a 3 in parallelo, uno per area) | ricognizione read-only: file, simboli, dipendenze, test, ADR rilevanti | context map |
| 2b | `ExitPlanMode`, poi `/sdd-change-init` §A | sblocca la scrittura; crea il branch `feature/CHG-NNN-<slug>` e le bozze `plan.md` / `change-spec.md` (non committate) | branch, bozze |
| 3 | `/sdd-bootstrap` (solo se il Profile è `UNSET`) | intervista di setup dettagliata funzionale, architetturale e tecnica; prepara `CHG-001-project-setup` | Project Profile |
| 4 | `/sdd-interview` | intervista funzionale, architetturale e tecnica via `AskUserQuestion`, nessuna assunzione; chiude con il recap F/A/T scritto nella bozza `plan.md`, aperta nell'editor | decision log |
| 4b | `/sdd-design-review` (agent `sdd-architect`) | decidi tu classi, metodi, firme, collocazione, classi e metodi di test | design approvato |
| 5 | `/sdd-plan-proposal` (opz. agent `sdd-architect`) | compone il plan: sintesi F/A/T, change set, test plan, task in wave | `plan.md` aperto nell'editor |

**Approva il plan** via `AskUserQuestion` dopo aver letto `plan.md` nell'editor (ogni `.md` da approvare mostra il `⏱ Reading time`). Se lo rifiuti, descrivi le modifiche: l'intero plan viene riaperto finché non è approvato.

### Dopo l'approvazione
| Passo | Comando | Cosa fa | Output |
|-------|---------|---------|--------|
| 6 | `/sdd-change-init` §B | plan in stato `Approved`; con `sdd-doc-keeper` file ADR, milestone e task backlog | ADR, task |
| 7 | `/sdd-execute` | per wave: `sdd-developer` implementa ogni task, `sdd-verifier` lo verifica (max 3 iterazioni); al PASS il task è Done; poi verifica globale e commit `feat(CHG-NNN)` | codice, test, trace sul backlog |
| 8 | `/sdd-closure` | scrive `closure-report.md` (review di chiusura F/A/T), lo apre per la tua verifica finale e attende la tua decisione | review |
| 8b | *(se chiedi modifiche)* `/sdd-execute` in modalità rework | fix sullo stesso branch, commit `fix(CHG-NNN): rework R<n>`; poi di nuovo al passo 8 | commit di rework |
| 9 | `/sdd-consolidate` | solo dopo l'approvazione: sposta spec, ADR e changelog nei docs generali, aggiorna ROADMAP e README, chiude il backlog, commit `docs(CHG-NNN)` | docs generali |
| 10 | merge manuale su `main` | lo fai tu: la pipeline non fa mai merge né push | — |

Al passo 7 puoi anche procedere task per task: chiedi a `sdd-developer` di implementare un task, poi a `sdd-verifier` di verificarlo, e ripeti fino al PASS.

### Comandi di supporto (in qualsiasi momento)
| Comando | Cosa fa |
|---------|---------|
| `backlog task list --plain -m "CHG-NNN <titolo>"` | stato dei task della change |
| `backlog board` · `backlog browser` | avanzamento visuale |
| `/backlog-md` | convenzioni di tracciamento dei task |
| `/sdd-kit-evolve` | modifica la pipeline stessa |
| `/sdd-setup-prompt [--check]` | rigenera o verifica `SETUP_PROMPT.it.md` |

> **Resume**: su un branch `feature/CHG-*`, rileggi `docs/changes/<CHG>/plan.md` e la lista dei task, poi riparti dal passo in cui eri rimasto.

## 🧪 Esempio: dal setup alla prima change
*Percorso illustrativo: progetto, nomi e risposte sono inventati.* Obiettivo: una piccola REST API per prenotare sale riunioni.

**0 · Installazione** (vedi sopra): `Esegui @SETUP_PROMPT.it.md` → kit su `main`, commit `chore: bootstrap sdd kit`.

**1 · Prima richiesta** (plan mode attivo, Profile `UNSET`):
```text
Tu:      Realizza una REST API per prenotare sale riunioni: crea, elenca e cancella prenotazioni.
Claude:  Fase 0: sdd-explorer trova un repo vuoto → greenfield. Avvio l'intervista di bootstrap.
```

**2 · Intervista** (`sdd-bootstrap` + `sdd-interview`): Claude chiede con `AskUserQuestion`, F → A → T, opzioni con trade-off, nessuna assunzione.

| Blocco | Domanda (estratto) | La tua risposta |
|--------|--------------------|-----------------|
| F | Attori? Regole principali? | dipendente, admin · nessuna sovrapposizione per sala |
| A | Stile e layout? | monolite modulare a livelli · `api / domain / infra` |
| A | Dependency rules? | `api → domain`, `infra → domain`, `domain → ∅` |
| T | Linguaggio, framework, test? | TypeScript 5 · Fastify · Vitest, test-after, `*.test.ts` accanto al codice |

Chiude con il **recap F/A/T** e il Profile; tu confermi:
```text
Funzionale     · crea/elenca/cancella prenotazioni · niente sovrapposizioni · out of scope: auth
Architetturale · monolite modulare a livelli · il domain non ha dipendenze
Tecnico        · TypeScript 5 / Fastify / Vitest · error model: tipo Result
```

**3 · Design review** (`sdd-design-review`): accetti o modifichi le classi e i test proposti.

| # | Classe | Op | Collocazione | Metodo — firma | Abstract |
|---|--------|----|--------------|----------------|----------|
| 1 | `BookingService` | A | `domain` / service | `create(input: NewBooking): Result<Booking, BookingError>` | rifiuta le sovrapposizioni, persiste tramite port |
| 2 | `BookingRepository` | A | `infra` / adapter | `findOverlapping(room: RoomId, slot: Slot): Promise<Booking[]>` | query per sala e fascia oraria |

**4 · Plan**: `plan.md` si apre nell'editor (con il tempo di lettura) e si apre con la sintesi F/A/T del §0, il change set sopra, il test plan e le wave di task (budget di 400 LOC / 10 file per task). Rispondi *"approvo"*, oppure *"rinomina `Slot` in `TimeSlot`"* e il plan viene mostrato di nuovo.

**5 · Change init** (dopo l'approvazione): il branch `feature/CHG-001-project-setup` e `docs/changes/CHG-001-*` esistono già dalla Fase 1; ora il plan passa ad `Approved` e vengono creati ADR, milestone e task sul backlog (`backlog board`).

**6 · Execute ⇄ Verify**: wave di `sdd-developer` su file disgiunti, ogni task controllato da un `sdd-verifier` indipendente (FAIL → fix → nuova verifica, max 3 iterazioni); poi la verifica globale (build, lint, suite completa, conformità del change set). Commit `feat(CHG-001): project setup and bookings`.

**7 · Closure**: una review F/A/T, entro ~100 righe.
```text
Verdetto: verifica globale PASS · Decisione richiesta: verifica finale
Funzionale     · prenotazioni create, elencate, cancellate; sovrapposizioni rifiutate (AC-1..AC-4 ✓)
Architetturale · dependency rules ✓ · ADR-0001..0003 accettati
Tecnico        · build ✓ lint ✓ test 24/24 · coverage 87%
| File | Classe | Metodo — firma | Abstract |
| src/domain/booking-service.ts | BookingService | create(input: NewBooking): Result<…> | controllo sovrapposizioni + persistenza |
```
Scegli **Approva**, **Richiedi modifiche** (→ rework R1 sullo stesso branch) o **Sospendi**.

**8 · Consolidate** (dopo l'approvazione): spec, ADR e changelog passano in `docs/`, ROADMAP e README vengono aggiornati, commit `docs(CHG-001): consolidate`.

**9 · Merge** (tu): `git switch main && git merge feature/CHG-001-project-setup`.

**10 · Change successiva**: una nuova richiesta in plan mode ("aggiungi la ricerca di disponibilità delle sale") avvia `CHG-002` con lo stesso flusso, senza bootstrap: il Profile ora è `SET`.

## 📁 Kit structure
```text
CLAUDE.md                      # regole, state machine, Project Profile, override
SETUP_PROMPT.md                # bundle self-contained per nuovi progetti (EN)
SETUP_PROMPT.it.md             # stesso bundle, kit in italiano
README.it.md                  # versione italiana di questo README
.claude/
  agents/   sdd-explorer · sdd-architect · sdd-developer · sdd-verifier · sdd-doc-keeper
  skills/   sdd-interview · sdd-bootstrap · sdd-design-review · sdd-plan-proposal · sdd-change-init
            sdd-execute · sdd-closure · sdd-consolidate · backlog-md
            sdd-kit-evolve · sdd-setup-prompt
  kit/      VERSION · KIT_CHANGELOG.md · setup.mjs · build-setup-prompt.mjs
            templates/{change,project,report}
```

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · merge su `main` solo dopo l'approvazione del tech lead.
