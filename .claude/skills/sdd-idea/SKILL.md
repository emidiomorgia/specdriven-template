---
name: sdd-idea
description: Captures and maintains ideas in the Backlog.md `Backlog` status (future user stories not yet analysed). Add, edit, prioritize, discard. An idea is picked at the start of Phase 3 and becomes the user story's parent task. Command /sdd-idea.
argument-hint: "<idea text> | list | prio TASK-N <High|Medium|Low> | move TASK-N <ordinal> | drop TASK-N"
---

# SDD · Idea backlog

An idea = Backlog.md task with status `Backlog`, label `idea`, **no milestone, no parent**. It is not a user story yet: no branch, no plan, no sprint. It is refined by the Phase 3 interview and then converted (`sdd-userstory-init` §B2).

## Commands
| Request | Action |
|---------|--------|
| `/sdd-idea <text>` (add) | `backlog task create "<title>" -s Backlog -l idea [--priority <High\|Medium\|Low>] -d "<one-line context>"`. Title: short noun phrase or *"As a … I want … so that …"*. Ask nothing unless the text is ambiguous. |
| `list` | `backlog task list --plain -s Backlog` (or show the Ideas table of `ROADMAP.md`) |
| edit | `backlog task edit TASK-N -t "<title>" -d "<context>" --add-label <l>` |
| `prio TASK-N <p>` | `backlog task edit TASK-N --priority <p>` |
| `move TASK-N <ordinal>` | `backlog task edit TASK-N --ordinal <n>` (lower = higher in the list) |
| `drop TASK-N` | `backlog task archive TASK-N` (reversible with `backlog task restore`); permanent removal only if the tech lead asks (`backlog task delete`) |

Parking a request during Phase 3 intake ("not now") is the same as add: the interview does not start.

## After every change
1. `node .claude/kit/scripts/sdd-roadmap.mjs sync --event "idea <added|updated|dropped>: TASK-N"` (regenerates `ROADMAP.md`).
2. **No commit.** The files stay uncommitted and go into the next user story's first `feat` commit (CLAUDE.md §5).

## Rules
- Refinement (functional/technical/architectural decisions, ACs, design) never happens on the idea: it lives in the Phase 3 interview and in the user story's `spec.md` / `design.md`. Keep the idea's description to one line of context.
- Never create `US-NNN` identifiers or milestones from this skill.
- The CLI is the only writer of `backlog/`; `ROADMAP.md` is generated and never edited by hand.
