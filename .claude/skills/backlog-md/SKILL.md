---
name: backlog-md
description: Convenzioni per gestire milestone e task con la CLI Backlog.md (backlog/) nella pipeline SDD, incluso il tracciamento dei dialoghi developer-verifier-tech lead nei commenti, i verdetti nelle note e il changelog nel final summary.
---

# Backlog.md · Convenzioni SDD

Usa **sempre la CLI** (`backlog ...`), mai l'editing diretto dei file in `backlog/`: la CLI mantiene frontmatter e marker (`SECTION:*`, `AC:*`, `COMMENTS:*`) compatibili con `backlog board`, `backlog browser` e i plugin per IDE.

## Mapping

| SDD | Backlog.md |
|-----|------------|
| Change | milestone `CHG-NNN <titolo>` (`backlog/milestones/m-N - *.md`) |
| Riga del plan §7 | task `CHG-NNN · <titolo>` con `-m`, `-l chg-NNN,<layer>`, `--dep` |
| AC | `--ac` (spunta con `--check-ac N` solo il verifier) |
| Dialogo tra agenti | `--comment` con `--comment-author` |
| Esiti delle verifiche | `--append-notes` (Implementation Notes) |
| Changelog del task | `--final-summary` / `--append-final-summary` |
| Stati | `To Do → In Progress (dev) → In Review (verifier) → Done`; FAIL → `In Progress` |

## Formato dei messaggi (commenti)

| Autore | Prefisso | Contenuto |
|--------|----------|-----------|
| `@sdd-developer` | `[DEV#i]` | `start` · `done: files=<…>; tests=<n pass/n fail>; note=<…>` |
| `@sdd-verifier` | `[VER#i] PASS\|FAIL` | findings `F1 [sev] file:line — atteso/ottenuto` |
| `@tech-lead` | `[TL#R<n>]` | feedback verbatim del tech lead |
| `@sdd-orchestrator` | `[ORC]` | escalation, riapertura, cambio scope |

Note (append-only): `V#i · <data> · PASS|FAIL · build ✓ lint ✓ test 42/42 · AC 1,2 ✓ 3 ✗`.
Final Summary: `R<n>: + <aggiunto>; ~ <modificato>; - <rimosso>` (una riga per round).

## Comandi

```bash
backlog milestone add "CHG-001 Project setup" --description "..."
backlog task create "CHG-001 · Scaffold" -m "CHG-001 Project setup" -l chg-001,infra --type chore --priority high -d "..." --ac "..." --dep TASK-1
backlog task edit TASK-3 -s "In Progress" --comment "[DEV#1] start" --comment-author "@sdd-developer"
backlog task edit TASK-3 -s "In Review" --append-final-summary "R0: + UserService.register" --comment "[DEV#1] done: ..." --comment-author "@sdd-developer"
backlog task edit TASK-3 -s Done --check-ac 1 --check-ac 2 --append-notes "V#1 · PASS · ..." --comment "[VER#1] PASS" --comment-author "@sdd-verifier"
backlog task list --plain -m "CHG-001 Project setup"
backlog task TASK-3 --plain
```

## Multilinea
- bash: `--comment $'riga1\nriga2'`
- PowerShell: stringa con newline reali (here-string `@'…'@` assegnata a una variabile).
- Un `\n` letterale **non** viene convertito.
- Le righe `---` isolate sono riservate nei commenti: non usarle.

## Visualizzazione (tech lead)
`backlog board` (TUI), `backlog browser` (web UI su :6420), `backlog task list --plain -m "<milestone>"`.
