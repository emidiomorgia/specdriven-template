---
name: sdd-change-init
description: Fase 3 SDD, subito dopo l'approvazione del plan. Crea il feature branch, la cartella docs/changes/CHG-NNN-slug (change-spec, ADR, plan, changelog), la milestone e i task backlog.md, e aggiorna la ROADMAP.
---

# SDD · Change init

## 1. CHG-ID
```bash
ls docs/changes | grep -oE '^CHG-[0-9]{3}' ; git branch --list 'feature/CHG-*'
```
`NNN = max + 1` (001 se vuoto). Slug kebab-case di al massimo 5 parole.
ADR: `NNNN = max(docs/adr/ADR-*, docs/changes/*/adr/ADR-*) + 1`.

## 2. Branch
- Il working tree deve essere pulito; se non lo è, fermati e chiedi al tech lead.
- Se il repo non ha commit: commit del kit `chore: bootstrap sdd kit` su `main`.
- `git switch main && git switch -c feature/CHG-NNN-<slug>`. Se il tech lead ha indicato un'altra base, usa quella.

## 3. Docs della change (delegabile a `sdd-doc-keeper`, in parallelo al §4)
`docs/changes/CHG-NNN-<slug>/`:

| File | Template | Contenuto |
|------|----------|-----------|
| `change-spec.md` | `templates/change/change-spec.md` | FR, NFR, AC, out of scope (dal plan §3) |
| `adr/ADR-NNNN-<slug>.md` | `templates/change/adr.md` | uno per decisione architetturale (plan §4), stato `Proposed` |
| `plan.md` | — | plan approvato **verbatim**, con l'header metadata del template |
| `changelog.md` | `templates/change/changelog.md` | sezioni vuote, compilate in Fase 4 |

## 4. Backlog (skill `backlog-md`)
1. `backlog milestone add "CHG-NNN <titolo>" --description "<obiettivo 1 riga> · docs/changes/CHG-NNN-<slug>/"`
2. Un task per ogni riga del plan §7, nell'ordine topologico:
   ```bash
   backlog task create "CHG-NNN · <task>" -m "CHG-NNN <titolo>" -l chg-NNN,<layer> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · size stim.: <LOC>/<file>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/changes/CHG-NNN-<slug>/plan.md
   ```
3. Task finale `CHG-NNN · Verifica & chiusura` con `--dep` su tutti gli altri task. Raccoglie la verifica globale, il feedback del tech lead e i round di rework.
4. Annota nel plan (tabella §7) gli ID `TASK-x` reali.

## 5. ROADMAP
In `docs/ROADMAP.md` aggiungi o aggiorna la riga della change con stato `🔵 In progress`.

## 6. Nessun commit qui
Il primo commit della change avviene al PASS globale (Fase 4), così da minimizzare i commit.
