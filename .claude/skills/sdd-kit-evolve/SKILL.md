---
name: sdd-kit-evolve
description: Modifica in corso della pipeline SDD stessa (fasi, regole, skill, agent, template, convenzioni), anche a change attiva. Classifica la richiesta (override di progetto o evoluzione del kit), propone un delta tabellare, applica dopo l'approvazione, incrementa la versione del kit e rigenera SETUP_PROMPT.md. Si usa quando il tech lead chiede di cambiare come funziona il workflow, non il prodotto.
---

# SDD · Kit evolution

## Trigger
Il tech lead chiede di cambiare **il modo di lavorare**: una fase, un gate, il formato di un artefatto, un agent, una skill, una convenzione git o backlog. Vale in qualunque momento, anche a metà di una change.
Una richiesta che riguarda il prodotto segue invece la pipeline normale (Fase 0).

## 1. Classificazione dello scope
Se lo scope non è esplicito, chiedilo con `AskUserQuestion`:

| Scope | Dove si scrive | Propagato in SETUP_PROMPT | Bump di versione |
|-------|----------------|---------------------------|------------------|
| **Evoluzione del kit** (Raccomandato se la regola è generale) | `CLAUDE.md` §0–§8 e §10, `.claude/{skills,agents,kit}/**` | sì | sì |
| **Override di progetto** | solo `CLAUDE.md §9` | no (il generatore azzera §9) | no |
| **Una tantum** | nulla (vale per la sessione o la change corrente) | no | no |

## 2. Delta proposal
Mostra al tech lead:

| # | File kit | Sezione | Op | Abstract del delta |
|---|----------|---------|----|--------------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | max iterazioni 3 → 5 |

più:
- **Bump**: `MAJOR` (state machine o formato artefatti incompatibile) · `MINOR` (nuova skill, agent, fase o sezione) · `PATCH` (wording, chiarimenti).
- **Impatto sulla change attiva**: da quale fase ha effetto, artefatti già prodotti da migrare (sì/no).

Approvazione con `AskUserQuestion`: `Applica (Raccomandato)` · `Modifica il delta` · `Annulla`. Per delta MAJOR usa il plan mode.

## 3. Applicazione

| Contesto | Branch | Commit |
|----------|--------|--------|
| Change attiva (`feature/CHG-*`) | stesso branch: il kit evolve insieme alla change | `chore(kit): <sintesi>`, separato dai commit `feat`/`fix` |
| Nessuna change attiva | `kit/<slug>` da `main` | `chore(kit): <sintesi>` |

1. Applica i delta. Mantieni coerenti i riferimenti incrociati: tabella §3 di `CLAUDE.md`, sezione "Kit structure" del README, nomi di skill e agent.
2. Aggiorna `.claude/kit/VERSION` (semver) e aggiungi in testa a `.claude/kit/KIT_CHANGELOG.md` la entry `## vX.Y.Z — YYYY-MM-DD` con Added, Changed e Removed.
3. Rigenera il bundle con la skill `sdd-setup-prompt`: la validazione dei riferimenti deve passare.
4. Esegui un unico commit che contenga delta, VERSION, KIT_CHANGELOG e SETUP_PROMPT.

## 4. Hot reload (change attiva)
- Prima della fase successiva rileggi i file del kit modificati: `CLAUDE.md` è caricato a inizio sessione, quindi le regole nuove vanno rilette esplicitamente.
- Traccia l'evento sul task di chiusura: `backlog task edit <closure-task> --comment "[ORC] kit vX.Y.Z: <sintesi> · effetto da Fase N" --comment-author "@sdd-orchestrator"`.
- Migra gli artefatti già prodotti (es. un template cambiato) solo se il tech lead lo conferma.

## 5. Propagazione ad altri progetti
Nel progetto target: `Esegui @SETUP_PROMPT.md`. Il prompt rileva `.claude/kit/VERSION` ed esegue un **upgrade** che preserva §2 Profile e §9 Override.
