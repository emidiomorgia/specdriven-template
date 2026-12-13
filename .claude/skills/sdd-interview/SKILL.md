---
name: sdd-interview
description: SDD Phase 3. Structured interview of the tech lead (functional, technical, architectural) through AskUserQuestion in plan mode; at close drafts the design, opens the feature branch and writes the draft plan and change-spec for approval in the editor. Used for every new change request; never assumes.
---

# SDD · Interview

## Preconditions
- Plan mode on (read-only), Profile `SET`. Intake first: up to 3 `sdd-explorer` in parallel on distinct areas (context map; on greenfield it may be empty).
- Branch and drafts do **not** exist yet: they are created at close (§4–§5).
- **Idea pick**: if `backlog task list --plain -s Backlog` is not empty, first ask with `AskUserQuestion`: `New request` · one option per idea (up to 3 by ordinal, `Other` = a different TASK-ID) · `Park the request as an idea` (skill `sdd-idea`, interview does not start). A picked idea feeds the interview as the request and is converted into the change's parent task at `sdd-change-init` §B2 (its ID is recorded at §A1b).
- If `CLAUDE.md §2 status: UNSET`, run the Setup section of the `sdd-bootstrap` skill **first**.

## Protocol
1. All three sections are asked for every change, in the order **Functional → Technical → Architectural**.
   - **Never assume.** An answer already found in the request, the code, the §2 Profile, the ADRs or `docs/FUNCTIONAL_SPEC.md` becomes the first option of the question, labeled `(Confirm: <source>)`: the tech lead confirms or changes it.
   - A section looks not applicable (e.g. a pure refactor with no functional impact)? Ask the tech lead to confirm `§<Section>: N/A — <reason>`; skip it only after confirmation.
   - At most 4 questions per `AskUserQuestion`; add calls until no point is open.
2. Rules for the questions:
   - `header` is the abbreviated section name plus the topic (e.g. `Arch·Persist`).
   - 2 to 4 options. The recommended option goes first with the suffix `(Recommended)`.
   - Each option's `description` states the concrete technical trade-off: complexity, coupling, cost of change, test impact.
   - Use `preview` to compare code alternatives, package layouts or signatures.
   - Use `multiSelect` only for additive choices (e.g. test types, NFRs).
   - Options follow the Profile's `architecture` and `test_strategy`; the kit imposes no style of its own.
3. Closing: build the **Decision Log** that will flow into the design draft and the plan (§2 of the plan template). Every row has source `TL` or `TL-confirmed <code|Profile|ADR-NNNN|spec>`.

| Area | Decision | Source (TL / TL-confirmed <…>) | Rationale |

4. **Design draft**: delegate to `sdd-architect` (internal step, `sdd-design-review`; the tech lead does not run it) the Design and Test design tables. If the change adds no class, module or public method, record `Design: N/A — <reason>` (confirmed by the tech lead).
5. **Hand-off**: `ExitPlanMode`; `sdd-change-init` §A (branch, folder, drafts); write the **F/A/T recap** (Functional · Architectural · Technical, one line per decision) into `plan.md` §0 and the Decision Log into §2, FR/NFR/AC into `change-spec.md`, the design tables into plan §5–§6. Update `⏱ Reading time`, open `plan.md` in the editor, short verdict in chat.
6. `AskUserQuestion` (`Approve` · `Edit (describe in Other)`): edits applied **literally** to the file, which is re-opened; loop (rounds D<k>, no cap; one architectural area per round if over budget) until approved. Never change an approved element on your own. Then Phase 4 (`sdd-plan-proposal`).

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
- Test strategy for the change: order (confirm `test_strategy.order`), types, fixtures, test doubles.
- Performance budget; concurrency.
- Feature flags; backward compatibility; rollout strategy.
- Tooling: lint, format, codegen.

**Architectural**
- Placement: which areas of `architecture.package_layout` and which `element_roles` are involved; new areas or roles.
- Patterns the tech lead wants applied (or excluded) for this change.
- Integration: sync or async, contract, versioning; for distributed topologies, which services are touched.
- Persistence: model, transactional boundaries, consistency, migrations.
- Cross-cutting: authn/authz, observability, resilience, caching.
- Impact on existing ADRs: extends, supersedes or conflicts.
