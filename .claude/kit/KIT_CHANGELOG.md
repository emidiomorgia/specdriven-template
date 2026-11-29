# SDD Kit — Changelog

## v1.2.0 — 2026-11-29
### Added
- CLAUDE.md §7: **Review budget** per task (default ≤ ~400 LOC added+deleted test inclusi, ≤ ~10 file, 1 concern; esclusi lockfile/generati/snapshot), override via §9.
- Template closure report: tabella "Guida alla review (per task)" con file set, size reale vs stima e comando di diff per task.
- Developer: esito `OVERSIZE` (stima sforata >25% o budget superato) con proposta di split.
### Changed
- Template plan §7: colonne `Concern` e `Size stim. (LOC / file)`, riga eccezioni al budget.
- `sdd-architect`: il limite ≤ ~300 LOC diventa il review budget di §7, con strategie di split.
- `sdd-plan-proposal`: regola e check di checklist sul review budget.
- `sdd-change-init`: concern e size stimata nella descrizione del task backlog.
- `sdd-verifier`: check 6 di misura della size sul file set (`git diff --numstat`); sforamento non dichiarato → finding `major`; size nelle note del verdetto.
- `sdd-execute`: gestione `OVERSIZE` (split, eccezione motivata, riduzione scope); task di rework entro budget.

## v1.1.0 — 2026-11-29
### Added
- Skill `sdd-kit-evolve`: modifica della pipeline in corso, con classificazione dello scope (kit, override, una tantum), delta tabellare, bump semver e hot reload sulla change attiva.
- Skill e comando `/sdd-setup-prompt [--check]`: rigenerazione e verifica di SETUP_PROMPT.md.
- `VERSION`, `KIT_CHANGELOG.md`.
- Generatore: manifest con hash, validazione dei riferimenti a skill e agent in CLAUDE.md, output deterministico, modalità `--check`.
- SETUP_PROMPT: modalità **upgrade** (preserva §2 Profile e §9 Override, branch `kit/upgrade-vX.Y.Z`).
### Changed
- CLAUDE.md: §0 distingue override ed evoluzione del kit; §5 aggiunge branch e commit `kit/*` / `chore(kit)`; nuovo §10 Evoluzione della pipeline.

## v1.0.0 — 2026-11-29
### Added
- Pipeline SDD: intake → interview → plan → change init → execute ⇄ verify → closure → consolidate.
- Agent: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Template di change, di progetto e di report; integrazione Backlog.md (1 milestone per change).
