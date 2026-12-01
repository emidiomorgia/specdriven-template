---
name: sdd-change-init
description: SDD Phase 3, right after plan approval. Creates the feature branch, the docs/changes/CHG-NNN-slug folder (change-spec, ADR, plan, changelog), the milestone and the backlog.md tasks, and updates the ROADMAP.
---

# SDD · Change init

## 1. CHG-ID
```bash
ls docs/changes | grep -oE '^CHG-[0-9]{3}' ; git branch --list 'feature/CHG-*'
```
`NNN = max + 1` (001 if empty). Kebab-case slug of at most 5 words.
ADR: `NNNN = max(docs/adr/ADR-*, docs/changes/*/adr/ADR-*) + 1`.

## 2. Branch
- The working tree must be clean; if it is not, stop and ask the tech lead.
- If the repo has no commits: kit commit `chore: bootstrap sdd kit` on `main`.
- `git switch main && git switch -c feature/CHG-NNN-<slug>`. If the tech lead indicated another base, use that.

## 3. Change docs (delegable to `sdd-doc-keeper`, in parallel with §4)
`docs/changes/CHG-NNN-<slug>/`:

| File | Template | Content |
|------|----------|---------|
| `change-spec.md` | `templates/change/change-spec.md` | FR, NFR, AC, out of scope (from plan §3) |
| `adr/ADR-NNNN-<slug>.md` | `templates/change/adr.md` | one per architectural decision (plan §4), status `Proposed` |
| `plan.md` | — | approved plan **verbatim**, with the template's metadata header |
| `changelog.md` | `templates/change/changelog.md` | empty sections, filled in Phase 4 |

## 4. Backlog (skill `backlog-md`)
1. `backlog milestone add "CHG-NNN <title>" --description "<1-line goal> · docs/changes/CHG-NNN-<slug>/"`
2. One task for each row of plan §7, in topological order:
   ```bash
   backlog task create "CHG-NNN · <task>" -m "CHG-NNN <title>" -l chg-NNN,<layer> --type <feature|fix|refactor|chore|docs|test> \
     --priority <high|medium|low> -d "<scope + file set> · concern: <…> · est. size: <LOC>/<files>" --ac "<AC-n ...>" --dep <TASK-x> \
     --ref docs/changes/CHG-NNN-<slug>/plan.md
   ```
3. Final task `CHG-NNN · Verification & closure` with `--dep` on all the other tasks. It collects the global verification, the tech lead's feedback and the rework rounds.
4. Record the actual `TASK-x` IDs in the plan (§7 table).

## 5. ROADMAP
In `docs/ROADMAP.md` add or update the change's row with status `🔵 In progress`.

## 6. No commit here
The change's first commit happens at the global PASS (Phase 4), so as to minimize commits.
