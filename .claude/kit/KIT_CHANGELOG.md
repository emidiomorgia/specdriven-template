# SDD Kit — Changelog

## v1.0.0 — 2026-12-14
### Added
- First public release of the Spec-Driven Development kit for Claude Code, stack- and architecture-agnostic.
- Pipeline (CLAUDE.md §3): kit setup → bootstrap → user story interview → plan (single approval gate) → execute ⇄ verify → closure → rework → consolidate.
- Skills: `sdd-bootstrap`, `sdd-interview`, `sdd-design-review`, `sdd-userstory-init`, `sdd-plan-proposal`, `sdd-execute`, `sdd-closure`, `sdd-consolidate`, `sdd-idea`, `sdd-sprint`, `sdd-kit-evolve`, `sdd-setup-prompt`, `backlog-md`.
- Agents: `sdd-explorer`, `sdd-architect`, `sdd-developer`, `sdd-verifier`, `sdd-doc-keeper`.
- Templates: user story (spec, plan, changelog, ADR), project docs, closure report.
- Backlog.md integration: sprints as milestones, idea backlog, 1 user story = 1 parent task with subtasks; generated `SPRINTS.md` and `docs/sprints/S<N>.md` with burndown and progress charts (`.claude/kit/scripts/sdd-sprints.mjs`).
- Quality gates: independent verification, dev ⇄ verifier loop limit, per-task review budget, review document budget and reading time.
- Self-contained setup bundle `SETUP_PROMPT.md` (install and upgrade, Profile and Overrides preserved) and Italian variant `SETUP_PROMPT.it.md`.
- Repository release workflow `.github/workflows/release-setup.yml`: a `v*` tag on `main` publishes a GitHub Release with the two setup prompts as assets.
