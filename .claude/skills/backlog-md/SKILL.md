---
name: backlog-md
description: Conventions for managing milestones and tasks with the Backlog.md CLI (backlog/) in the SDD pipeline, including tracking of developer-verifier-tech lead dialogues in comments, verdicts in notes and the changelog in the final summary.
---

# Backlog.md · SDD conventions

**Always use the CLI** (`backlog ...`), never direct editing of the files in `backlog/`: the CLI keeps frontmatter and markers (`SECTION:*`, `AC:*`, `COMMENTS:*`) compatible with `backlog board`, `backlog browser` and the IDE plugins.

## Mapping

| SDD | Backlog.md |
|-----|------------|
| Change | milestone `CHG-NNN <title>` (`backlog/milestones/m-N - *.md`) |
| Plan §7 row | task `CHG-NNN · <title>` with `-m`, `-l chg-NNN,<area>` (architectural area of the Profile), `--dep` |
| AC | `--ac` (checked with `--check-ac N` by the verifier only) |
| Dialogue between agents | `--comment` with `--comment-author` |
| Verification outcomes | `--append-notes` (Implementation Notes) |
| Task changelog | `--final-summary` / `--append-final-summary` |
| Statuses | `To Do → In Progress (dev) → In Review (verifier, then tech lead) → Done`; Done only after TL approval, set by the orchestrator; verifier FAIL or TL changes → `In Progress` |

## Message format (comments)

| Author | Prefix | Content |
|--------|--------|---------|
| `@sdd-developer` | `[DEV#i]` | `start` · `done: files=<…>; tests=<n pass/n fail>; note=<…>` |
| `@sdd-verifier` | `[VER#i] PASS\|FAIL` | findings `F1 [sev] file:line — expected/got` |
| `@tech-lead` | `[TL#T<k>]` | task review round k: `approved` or the feedback verbatim |
| `@tech-lead` | `[TL#R<n>]` | change-level feedback verbatim (rework round n) |
| `@sdd-orchestrator` | `[ORC]` | escalation, reopening, scope change |

Notes (append-only): `V#i · <date> · PASS|FAIL · build ✓ lint ✓ test 42/42 · AC 1,2 ✓ 3 ✗`.
Final Summary: `R<n>: + <added>; ~ <changed>; - <removed>` (one line per round).

## Commands

```bash
backlog milestone add "CHG-001 Project setup" --description "..."
backlog task create "CHG-001 · Scaffold" -m "CHG-001 Project setup" -l chg-001,infra --type chore --priority high -d "..." --ac "..." --dep TASK-1
backlog task edit TASK-3 -s "In Progress" --comment "[DEV#1] start" --comment-author "@sdd-developer"
backlog task edit TASK-3 -s "In Review" --append-final-summary "R0: + UserService.register" --comment "[DEV#1] done: ..." --comment-author "@sdd-developer"
backlog task edit TASK-3 --check-ac 1 --check-ac 2 --append-notes "V#1 · PASS · ..." --comment "[VER#1] PASS" --comment-author "@sdd-verifier"
backlog task edit TASK-3 -s Done --comment "[TL#T1] approved" --comment-author "@tech-lead"
backlog task list --plain -m "CHG-001 Project setup"
backlog task TASK-3 --plain
```

## Multiline
- bash: `--comment $'line1\nline2'`
- PowerShell: string with real newlines (here-string `@'…'@` assigned to a variable).
- A literal `\n` is **not** converted.
- Isolated `---` lines are reserved in comments: do not use them.

## Viewing (tech lead)
`backlog board` (TUI), `backlog browser` (web UI on :6420), `backlog task list --plain -m "<milestone>"`.
