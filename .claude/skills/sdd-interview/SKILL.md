---
name: sdd-interview
description: SDD Phase 1. Structured interview of the tech lead (functional, architectural, technical) through AskUserQuestion during plan mode, before the design review and the plan. Used for every new change request; never assumes.
---

# SDD · Interview

## Preconditions
- Plan mode active and Phase 0 completed: context map produced by `sdd-explorer` (on greenfield projects it may be empty).
- If `CLAUDE.md §2 status: UNSET`, run the Setup section of the `sdd-bootstrap` skill **first**.

## Protocol
1. All three sections are asked for every change, in the order **Functional → Architectural → Technical**.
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
3. Closing: build the **Decision Log** that will flow into the design review and the plan (§2 of the plan template). Every row has source `TL` or `TL-confirmed <code|Profile|ADR-NNNN|spec>`.

| Area | Decision | Source (TL / TL-confirmed <…>) | Rationale |

4. Show the **F/A/T recap**: three short blocks **Functional · Architectural · Technical**, each a bullet list of the decisions taken (one line each, human readable, tech lead register). Confirm with `AskUserQuestion` (`Confirm recap` · `Edit (describe in Other)`), looping until confirmed. Only then proceed to the design review.

## Question bank (select the relevant questions; every section is asked)

**Functional**
- Actors and roles; primary and secondary use cases.
- Business rules and invariants; states and transitions.
- Edge cases, user-facing error handling, idempotency.
- Measurable ACs; functional NFRs (i18n, a11y, audit).
- Data: entities, lifecycle, retention, privacy.
- Explicit out of scope.

**Architectural**
- Placement: which areas of `architecture.package_layout` and which `element_roles` are involved; new areas or roles.
- Patterns the tech lead wants applied (or excluded) for this change.
- Integration: sync or async, contract, versioning; for distributed topologies, which services are touched.
- Persistence: model, transactional boundaries, consistency, migrations.
- Cross-cutting: authn/authz, observability, resilience, caching.
- Impact on existing ADRs: extends, supersedes or conflicts.

**Technical**
- New libraries and their license; versions.
- Error model and validation (confirm the Profile's or deviate).
- Test strategy for the change: order (confirm `test_strategy.order`), types, fixtures, test doubles.
- Performance budget; concurrency.
- Feature flags; backward compatibility; rollout strategy.
- Tooling: lint, format, codegen.
