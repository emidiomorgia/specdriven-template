---
name: sdd-interview
description: SDD Phase 1. Structured interview of the tech lead (functional, architectural, technical) through AskUserQuestion during plan mode, before proposing the plan. Used for every new change request.
---

# SDD · Interview

## Preconditions
- Plan mode active and Phase 0 completed: context map produced by `sdd-explorer` (on greenfield projects it may be empty).
- If `CLAUDE.md §2 status: UNSET`, run the Setup section of the `sdd-bootstrap` skill **first**.

## Protocol
1. For each section, in the order **Functional → Architectural → Technical**:
   - Discard questions whose answer is already in the request, the code, the §2 Profile, the ADRs or `docs/FUNCTIONAL_SPEC.md`. Collect the assumptions.
   - If the section is not applicable (e.g. a pure refactor with no functional impact), skip it and note it for the plan: `§<Section>: N/A — <reason>`.
   - Make **one** `AskUserQuestion` call per section (at most 4 questions). A second call is allowed only if the answers open blocking points.
2. Rules for the questions:
   - `header` is the abbreviated section name plus the topic (e.g. `Arch·Persist`).
   - 2 to 4 options. The recommended option goes first with the suffix `(Recommended)`.
   - Each option's `description` states the concrete technical trade-off: complexity, coupling, cost of change, test impact.
   - Use `preview` to compare code alternatives, package layouts or signatures.
   - Use `multiSelect` only for additive choices (e.g. test types, NFRs).
   - Never ask things you can verify yourself.
3. Closing: build the **Decision Log** that will flow into the plan (§2 of the plan template).

| Area | Decision | Source (TL / code / assumption) | Rationale |

## Question bank (select only the relevant questions)

**Functional**
- Actors and roles; primary and secondary use cases.
- Business rules and invariants; states and transitions.
- Edge cases, user-facing error handling, idempotency.
- Measurable ACs; functional NFRs (i18n, a11y, audit).
- Data: entities, lifecycle, retention, privacy.
- Explicit out of scope.

**Architectural**
- Placement in the model: bounded context or module, layers involved.
- Patterns: CQRS, event-driven, saga, outbox, ports & adapters.
- Integration: sync or async, contract (REST, GraphQL, gRPC, events), versioning.
- Persistence: model, transactional boundaries, consistency (strong or eventual), migrations.
- Cross-cutting: authn/authz, observability (logs, metrics, traces), resilience (retry, circuit breaker), caching.
- Impact on existing ADRs: extends, supersedes or conflicts.

**Technical**
- New libraries and their license; versions.
- Error model (exception or Result/Either); validation.
- Test strategy: unit, integration, contract, e2e; fixtures; test doubles.
- Performance budget; concurrency.
- Feature flags; backward compatibility; rollout strategy.
- Tooling: lint, format, codegen.
