---
name: sdd-interview
description: SDD Phase 3. After a read-only intake in plan mode, opens the user story (branch, spec.md, design.md, tasks.md, ROADMAP), then runs the structured interview of the tech lead (functional, technical, architectural) through AskUserQuestion saving every block of answers to disk as it arrives; drafts the design and hands over to Phase 4 (single approval on the complete plan). Used for every new user story request; never assumes.
---

# SDD · Interview

## Preconditions
- Plan mode on (read-only) **for the intake only**, Profile `SET`. Intake: up to 3 `sdd-explorer` in parallel on distinct areas (context map; on greenfield it may be empty).
- **Resuming?** If the user story's folder already exists, skip intake and opening: read `spec.md` and restart from the first block with no row in the Decision Log.
- **Idea pick**: if `backlog task list --plain -s Backlog` is not empty, first ask with `AskUserQuestion`: `New request` · one option per idea (up to 3 by ordinal, `Other` = a different TASK-ID) · `Park the request as an idea` (skill `sdd-idea`, interview does not start). A picked idea feeds the interview as the request and is converted into the user story's parent task at `sdd-userstory-init` §B2 (its ID is recorded at §A1b).
- If `CLAUDE.md §2 status: UNSET`, run the Setup section of the `sdd-bootstrap` skill **first**.

## Opening (right after the intake)
`ExitPlanMode` with a 3-line plan: *open US-NNN on its branch, run the interview, write docs only; no code before the plan is approved*. Then `sdd-userstory-init` §A: branch, `spec.md`, `design.md`, `tasks.md`, ROADMAP. Only then ask the first question.

## Protocol
1. All three sections are asked for every user story, in the order **Functional → Technical → Architectural**.
   - **Never assume.** An answer already found in the request, the code, the §2 Profile, the ADRs or the root `spec.md` / `design.md` becomes the first option of the question, labeled `(Confirm: <source>)`: the tech lead confirms or changes it.
   - A section looks not applicable (e.g. a pure refactor with no functional impact)? Ask the tech lead to confirm `§<Section>: N/A — <reason>`; skip it only after confirmation.
   - At most 4 questions per `AskUserQuestion`; add calls until no point is open.
2. Rules for the questions:
   - `header` is the abbreviated section name plus the topic (e.g. `Arch·Persist`).
   - 2 to 4 options. The recommended option goes first with the suffix `(Recommended)`.
   - Each option's `description` states the concrete technical trade-off: complexity, coupling, cost of user story, test impact.
   - Use `preview` to compare code alternatives, package layouts or signatures.
   - Use `multiSelect` only for additive choices (e.g. test types, NFRs).
   - Options follow the Profile's `architecture` and `test_strategy`; the kit imposes no style of its own.
3. **Save before asking again.** As soon as an `AskUserQuestion` returns: append the answers to the **Decision Log** of `spec.md`, one row per decision; at the end of each block (F, T, A) also write what it settles (block F → FR/NFR/AC, business rules, out of scope), set the state row's `Next step` to the next block and run `sync` (CLAUDE.md §8). Every row has source `TL` or `TL-confirmed <code|Profile|ADR-NNNN|spec>`.

| Area | Decision | Source (TL / TL-confirmed <…>) | Rationale |

4. **Design draft**: state row `Next step: design draft`, then delegate to `sdd-architect` (internal step, `sdd-design-review`; the tech lead does not run it) the Design and Test design tables; write them into `design.md` as soon as they return. If the user story adds no class, module or public method, record `Design: N/A — <reason>` (confirmed by the tech lead).
5. **Hand-off**: complete `spec.md` with the **proposed** TL summary (Functional · Architectural · Technical, one line per decision); update `⏱ Reading time`; state row `Phase: 4 Plan`, `Next step: complete breakdown, risks, ADRs`; `sync`. **No approval is asked here**: continue straight to Phase 4 (`sdd-plan-proposal`), the single approval gate on the complete plan.

## Question bank (select the relevant questions; every section is asked)

**Functional**
- Actors and roles; primary and secondary use cases.
- Business rules and invariants; states and transitions.
- Edge cases, user-facing error handling, idempotency.
- Measurable ACs; functional NFRs (i18n, a11y, audit).
- Data: entities, lifecycle, retention, privacy.
- Explicit out of scope.

**Technical**
- New libraries and their license; versions.
- Error model and validation (confirm the Profile's or deviate).
- Test strategy for the user story: order (confirm `test_strategy.order`), types, fixtures, test doubles.
- Performance budget; concurrency.
- Feature flags; backward compatibility; rollout strategy.
- Tooling: lint, format, codegen.

**Architectural**
- Placement: which areas of `architecture.package_layout` and which `element_roles` are involved; new areas or roles.
- Patterns the tech lead wants applied (or excluded) for this user story.
- Integration: sync or async, contract, versioning; for distributed topologies, which services are touched.
- Persistence: model, transactional boundaries, consistency, migrations.
- Cross-cutting: authn/authz, observability, resilience, caching.
- Impact on existing ADRs: extends, supersedes or conflicts.
