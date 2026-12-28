---
name: sdd-kit-evolve
description: Ongoing modification of the SDD pipeline itself (phases, rules, skills, agents, templates, conventions), even with an active user story. Classifies the request (project override or kit evolution), proposes a tabular delta, applies it after approval, bumps the kit version and regenerates SETUP_PROMPT.md. Used when the tech lead asks to change how the workflow works, not the product.
---

# SDD · Kit evolution

## Trigger
The tech lead asks to change **the way of working**: a phase, a gate, an artifact's format, an agent, a skill, a git or backlog convention. Valid at any time, even with an active user story.
A request about the product follows the normal pipeline instead (Phases 2–3).

## 1. Scope classification
If the scope is not explicit, ask for it with `AskUserQuestion`:

| Scope | Where it is written | Propagated to SETUP_PROMPT | Version bump |
|-------|---------------------|----------------------------|--------------|
| **Kit evolution** (Recommended if the rule is general) | `CLAUDE.md` §0–§8 and §10, `.claude/{skills,agents,kit}/**` | yes | yes |
| **Project override** | `CLAUDE.md §9` only | no (the generator resets §9) | no |
| **One-off** | nothing (valid for the current session or user story) | no | no |

## 2. Delta proposal
Show the tech lead:

| # | Kit file | Section | Op | Delta abstract |
|---|----------|---------|----|----------------|
| 1 | `.claude/skills/sdd-execute/SKILL.md` | §2 Wave loop | M | max iterations 3 → 5 |

plus:
- **Bump**: `MAJOR` (incompatible state machine or artifact format) · `MINOR` (new skill, agent, phase or section) · `PATCH` (wording, clarifications).
- **Impact on the active user story**: from which phase it takes effect, already-produced artifacts to migrate (yes/no).

Approval with `AskUserQuestion`: `Apply (Recommended)` · `Edit the delta` · `Cancel`. For MAJOR deltas use plan mode (the plan file is the delta proposal; leave it with `ExitPlanMode`).

## 3. Application

| Context | Branch | Commit |
|---------|--------|--------|
| Active user story (`feature/US-*`) | same branch: the kit evolves together with the user story | `chore(kit): <summary>`, separate from the `feat`/`fix` commits |
| No active user story | `kit/<slug>` from `main` | `chore(kit): <summary>` |

1. Apply the deltas. Keep cross-references consistent: `CLAUDE.md` §3 table, the README's "Kit structure" section, skill and agent names.
2. Update `.claude/kit/VERSION` (semver) and add at the top of `.claude/kit/KIT_CHANGELOG.md` the entry `## vX.Y.Z — YYYY-MM-DD` with Added, Changed and Removed, plus `### Migration` (Profile values and artifacts to convert, one row per case) if existing projects must be adapted.
3. Regenerate the bundle with the `sdd-setup-prompt` skill: reference validation must pass.
4. Make a single commit containing delta, VERSION, KIT_CHANGELOG and SETUP_PROMPT.

## 4. Hot reload (active user story)
- Before the next phase re-read the modified kit files: `CLAUDE.md` is loaded at session start, so the new rules must be re-read explicitly.
- Log the event on the closure task: `backlog task edit <closure-task> --comment "[ORC] kit vX.Y.Z: <summary> · effective from Phase N" --comment-author "@sdd-orchestrator"`.
- Migrate already-produced artifacts (e.g. a changed template) only if the tech lead confirms.

## 5. Propagation to other projects
In the target project: `Run @SETUP_PROMPT.md`. The prompt detects `.claude/kit/VERSION` and performs an **upgrade** that preserves §2 Profile and §9 Override.
