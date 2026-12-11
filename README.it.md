<div align="center">

# specdriven-demo

**Pipeline Spec-Driven Development per Claude Code: dal plan mode dell'IDE al feature branch verificato, con traccia completa su Backlog.md.**

[![Workflow](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-pipeline)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-agents%20%2B%20skills-D97757)](#-kit-structure)
[![Backlog.md](https://img.shields.io/badge/tasks-Backlog.md-0A7EA4)](https://github.com/MrLesk/Backlog.md)
[![Stack](https://img.shields.io/badge/stack-agnostic-555)](#-quickstart)

[Pipeline](#-pipeline) · [Quickstart](#-quickstart) · [Kit structure](#-kit-structure)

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
```mermaid
flowchart LR
  R[Richiesta<br/>plan mode] --> E[Intake<br/>sdd-explorer ×N]
  E --> I[Interview<br/>AskUserQuestion]
  I --> DR[Design review<br/>decide il tech lead]
  DR --> P[Plan<br/>ExitPlanMode]
  P -->|approve| C[Change init<br/>branch + docs + backlog]
  C --> D[Dev ×N ∥] <--> V[Verifier]
  V -->|PASS: task Done| G[Verifica globale]
  G --> CL[Review di chiusura F/A/T<br/>verifica finale TL]
  CL -->|modifiche| D
  CL -->|approve| K[Consolidate<br/>docs · roadmap · README]
  K --> M[(merge manuale<br/>tech lead)]
```

| Fase | Skill | Agent |
|------|-------|-------|
| Intake | — | `sdd-explorer` |
| Interview | `sdd-interview`, `sdd-bootstrap` | main thread |
| Design review | `sdd-design-review` | `sdd-architect`, main thread |
| Plan | `sdd-plan-proposal` | `sdd-architect` |
| Change init | `sdd-change-init` | `sdd-doc-keeper` |
| Execute ⇄ Verify | `sdd-execute`, `backlog-md` | `sdd-developer`, `sdd-verifier` |
| Closure / Rework | `sdd-closure` | — |
| Consolidate | `sdd-consolidate` | `sdd-doc-keeper` |

## 🚀 Quickstart
Prerequisiti: Node >= 18, git e `npm i -g backlog.md`.

1. Copia `SETUP_PROMPT.it.md` nella root del progetto (nuovo o già dotato del kit). Per il kit in inglese usa `SETUP_PROMPT.md`.
2. In Claude Code esegui:
   ```text
   Esegui @SETUP_PROMPT.it.md
   ```
   Esegue **install**, oppure **upgrade** se il kit è già presente. L'upgrade preserva Profile e Override e lavora su `kit/upgrade-vX.Y.Z`.
3. Attiva il **plan mode** e descrivi la prima richiesta: produce `CHG-001` con il bootstrap di stack e architettura.

Per seguire l'avanzamento: `backlog board` oppure `backlog browser`.

## 🕹️ Esecuzione manuale step-by-step
Di norma la pipeline è automatica. Per pilotarla a mano, esegui i passi **in questo ordine**. Le skill si invocano con `/<nome>`, gli agent chiedendoli in linguaggio naturale (es. "usa sdd-explorer su ..."). Passa al passo successivo solo quando il precedente ha prodotto il suo output.

### Prima del plan (plan mode attivo)
| Step | Comando | Cosa fa | Output |
|------|---------|---------|--------|
| 1 | descrivi la richiesta in plan mode | avvia la Fase 0 (intake) | — |
| 2 | agent `sdd-explorer` (fino a 3 in parallelo, uno per area) | ricognizione read-only: file, simboli, dipendenze, test, ADR pertinenti | context map |
| 3 | `/sdd-bootstrap` (solo se Profile `UNSET`) | intervista di setup dettagliata funzionale, architetturale e tecnica; prepara `CHG-001-project-setup` | Project Profile |
| 4 | `/sdd-interview` | intervista funzionale, architetturale e tecnica via `AskUserQuestion`, senza assunzioni | decision log |
| 4b | `/sdd-design-review` (agent `sdd-architect`) | decidi classi, metodi, firme, collocazione, classi e metodi di test | design approvato |
| 5 | `/sdd-plan-proposal` (opz. agent `sdd-architect`) | compone il plan attorno al design approvato: change set, test plan, task in wave | plan, chiuso con `ExitPlanMode` |

**Approva il plan** → solo ora si esce dal plan mode. Se lo rifiuti, descrivi le modifiche: l'intero plan viene mostrato di nuovo finché non è approvato.

### Dopo l'approvazione
| Step | Comando | Cosa fa | Output |
|------|---------|---------|--------|
| 6 | `/sdd-change-init` | crea il branch `feature/CHG-NNN-<slug>` e (con `sdd-doc-keeper`) i documenti della change, la milestone e i task backlog | branch, `docs/changes/CHG-*`, task |
| 7 | `/sdd-execute` | per wave: `sdd-developer` implementa ogni task, `sdd-verifier` lo verifica (max 3 iterazioni); al PASS il task è Done; poi verifica globale e commit `feat(CHG-NNN)` | codice, test, trace sul backlog |
| 8 | `/sdd-closure` | presenta la review di chiusura (F/A/T) per la tua verifica finale e attende la tua decisione | report |
| 8b | *(se chiedi modifiche)* `/sdd-execute` in modalità rework | corregge sullo stesso branch, commit `fix(CHG-NNN): rework R<n>`; poi torna allo step 8 | commit di rework |
| 9 | `/sdd-consolidate` | solo dopo l'approvazione: riporta spec, ADR e changelog nei docs generali, aggiorna ROADMAP e README, chiude il backlog, commit `docs(CHG-NNN)` | docs generali |
| 10 | merge manuale su `main` | lo fai tu: la pipeline non fa mai merge né push | — |

Nello step 7 puoi anche andare task per task: chiedi a `sdd-developer` di implementare un task, poi a `sdd-verifier` di verificarlo, e ripeti fino al PASS.

### Comandi di supporto (in qualsiasi momento)
| Comando | Cosa fa |
|---------|---------|
| `backlog task list --plain -m "CHG-NNN <titolo>"` | stato dei task della change |
| `backlog board` · `backlog browser` | avanzamento visuale |
| `/backlog-md` | convenzioni di tracciamento sui task |
| `/sdd-kit-evolve` | modifica la pipeline stessa |
| `/sdd-setup-prompt [--check]` | rigenera o verifica `SETUP_PROMPT.md` |

> **Resume**: su un branch `feature/CHG-*`, rileggi `docs/changes/<CHG>/plan.md` e la lista task, poi riparti dallo step in cui eri rimasto.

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

## 🧬 Evolving the pipeline
| Azione | Come |
|--------|------|
| Modificare la pipeline (anche a change in corso) | chiedilo in linguaggio naturale → skill `sdd-kit-evolve` (delta → approvazione → bump semver) |
| Rigenerare il bundle | `/sdd-setup-prompt` |
| Verificare l'allineamento del bundle | `/sdd-setup-prompt --check` |
| Storico versioni | [.claude/kit/KIT_CHANGELOG.md](.claude/kit/KIT_CHANGELOG.md) |

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · merge su `main` solo dopo l'approvazione del tech lead.
