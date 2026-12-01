# SDD Kit — Changelog

## v1.3.0 — 2026-12-01
### Changed
- Localization: the kit is now written in English. The bundle is published in two variants: `SETUP_PROMPT.md` (English kit) and `SETUP_PROMPT.it.md` (Italian kit, maintained as a translation; not produced by the generator).
- `docs_language` default in the Profile template is now `en`; the closure task is named `Verification & closure`.

## v1.2.0 — 2026-11-29
### Added
- CLAUDE.md §7: per-task **Review budget** (default ≤ ~400 LOC added+deleted tests included, ≤ ~10 files, 1 concern; lockfiles/generated/snapshots excluded), override via §9.
- Closure report template: "Review guide (per task)" table with file set, actual vs estimated size and diff command per task.
- Developer: `OVERSIZE` outcome (estimate exceeded >25% or budget broken) with split proposal.
### Changed
- Plan template §7: columns `Concern` and `Est. size (LOC / files)`, budget exceptions row.
- `sdd-architect`: the ≤ ~300 LOC limit becomes the review budget of §7, with split strategies.
- `sdd-plan-proposal`: rule and checklist item on the review budget.
- `sdd-change-init`: concern and estimated size in the backlog task description.
- `sdd-verifier`: check 6 measuring size on the file set (`git diff --numstat`); undeclared overrun → `major` finding; size in the verdict notes.
- `sdd-execute`: `OVERSIZE` handling (split, motivated exception, scope reduction); rework tasks within budget.

## v1.1.0 — 2026-11-29
### Added
- Skill `sdd-kit-evolve`: ongoing pipeline modification, with scope classification (kit, override, one-off), tabular delta, semver bump and hot reload on the active change.
- Skill and command `/sdd-setup-prompt [--check]`: regeneration and verification of SETUP_PROMPT.md.
- `VERSION`, `KIT_CHANGELOG.md`.
- Generator: manifest with hashes, validation of skill and agent references in CLAUDE.md, deterministic output, `--check` mode.
- SETUP_PROMPT: **upgrade** mode (preserves §2 Profile and §9 Override, branch `kit/upgrade-vX.Y.Z`).
### Changed
- CLAUDE.md: §0 distinguishes override from kit evolution; §5 adds `kit/*` branch and `chore(kit)` commit; new §10 Pipeline evolution.

## v1.0.0 — 2026-11-29
### Added
- SDD pipeline: intake → interview → plan → change init → execute ⇄ verify → closure → consolidate.
- Agents: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Change, project and report templates; Backlog.md integration (1 milestone per change).
