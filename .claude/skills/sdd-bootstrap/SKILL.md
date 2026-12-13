---
name: sdd-bootstrap
description: SDD Phase 2, project setup (CLAUDE.md §2 status UNSET). Detailed interview of the tech lead on functional, technical and architectural choices in plan mode; at close opens the feature branch of CHG-001-project-setup and writes the draft plan, change-spec and Profile for approval in the editor. The kit prescribes no style: every choice comes from the tech lead.
---

# SDD · Bootstrap (CHG-001)

## Trigger
`CLAUDE.md §2` contains `status: UNSET`. CHG-001 is the **project setup change only**; the first feature is CHG-002 (Phase 3).
The interview runs in **plan mode** (read-only). Only when it is closed: `ExitPlanMode`, then `sdd-change-init` §A opens CHG-001 (branch `feature/CHG-001-project-setup`, draft `plan.md` and `change-spec.md`).

## 1. Detection (brownfield)
If code exists, launch `sdd-explorer` to infer language, framework, build tool, package structure, test runner, lint and CI. Every inferred fact becomes the first option of a question, labeled `(Detected)`: **never write it into the Profile without the tech lead's answer**.

## 2. Setup interview (AskUserQuestion, before `sdd-interview`)
The tech lead is the solution architect: the interview is **detailed** and **assumes nothing**.
- No cap on rounds; at most 4 questions per call. Continue until no point is open.
- Order: **F → T → A**. Each round covers one block below; a block may take several rounds.
- The kit ships **no catalogue** of architectural styles, modeling approaches or test orders: generate options from the stack and the answers given so far, each with its trade-off in `description`. Use `preview` to show the resulting package tree in the chosen language.
- Answers that open sub-questions (e.g. distributed topology → per-service modularity, communication) get a follow-up round.

| Block | Questions |
|-------|-----------|
| F · Functional | product vision and goal · actors and roles · core capabilities / use cases · key business rules and invariants · functional NFRs (i18n, a11y, audit, privacy) · explicit out of scope |
| T · Technical | project type · language and runtime with version · frameworks · libraries · build and mono/multi-repo tooling · test strategy: order (test-first, test-after, none), types, framework, test file layout, test class and test method naming, coverage target · lint, format, type-check · error model · CI, containerization, license, docs language |
| A · Architecture | architectural style · topology (single deployable, modular, distributed; if distributed: modular or not, service boundaries, communication) · domain modeling approach (whether to adopt one, and which) · element roles used to classify classes/modules · package layout · dependency rules · persistence model and access · integration / API style · cross-cutting (authn/authz, observability, resilience, caching) |

Closing, in this order:
1. Delegate to `sdd-architect` the **scaffolding design draft** (tables Design + Test design, as in `sdd-design-review`) from the answers.
2. `ExitPlanMode`, then `sdd-change-init` §A (branch, folder, drafts). No sprint exists yet: A1b records `Open Sprint 1` (end date asked by `sdd-sprint` §1; applied at §B2, together with CHG-001's parent task and subtasks).
3. Write into CHG-001's draft `plan.md`: §0 **F/A/T recap** (Functional · Architectural · Technical, one line per decision), the `Project Profile` section (below), the Decision Log and the scaffolding design in §5–§6; seed `change-spec.md` with block F. Update `⏱ Reading time`, open `plan.md` in the editor, short verdict in chat.
4. `AskUserQuestion` (`Approve` · `Edit (describe in Other)`): edits applied literally to the file, which is re-opened; loop (rounds D<k>) until approved. Then Phase 4 (`sdd-plan-proposal`) defines tasks and ADR drafts.

## 3. Output in the plan (CHG-001)
- **Project Profile** (YAML block to write into `CLAUDE.md §2` at execution). Every value is a tech lead answer:

```yaml
status: SET
name: <name>
type: <project type>
language: <lang@version>
runtime: <runtime@version>
frameworks: [<...>]
libraries: [<...>]
architecture:
  style: <as defined by the TL>
  topology: <as defined by the TL>
  modeling: <approach, or none>
  element_roles: [<role names used to classify classes/modules>]
  package_layout: |
    <tree with one line per area>
  dependency_rules:
    - "<area A> -> <area B> allowed"
    - "<area B> -> <area A> forbidden"
test_strategy:
  order: <test-first|test-after|none>
  types: [<...>]
  framework: <...>
  layout: <where test files live, relative to the code under test>
  naming: { classes: <pattern>, methods: <pattern> }
  coverage_target: <n%>
commands:                          # used by developer and verifier
  install: "<cmd>"
  build: "<cmd>"
  test: "<cmd>"
  test_scoped: "<cmd with {path} placeholder>"
  lint: "<cmd>"
  format: "<cmd>"
source_layout: { src: "<path>", tests: "<path>" }
naming: { files: <convention>, classes: <convention>, ... }
error_model: <as defined by the TL>
docs_language: en
license: <SPDX>
ci: <provider|none>
```

- `docs/FUNCTIONAL_SPEC.md` seeded with block F (vision, actors, capabilities, rules, NFRs, out of scope).
- Mandatory ADRs: `ADR-0001` stack and runtime, `ADR-0002` architecture (style, topology, modeling, dependency rules), `ADR-0003` test strategy. Further ADRs (persistence, integration) where applicable.
- Change set: scaffolding (manifest, build config, lint, test, folders per `architecture.package_layout`, `.gitignore`, optional CI), plus a *walking skeleton* with one green end-to-end test written per `test_strategy`.
- The scaffolding change set is drafted by `sdd-architect` and approved with the file; the plan shows it as table file / class / method · signature · abstract.

## 4. Execution (in Phase 5, dedicated tasks)
1. Write the Profile block into `CLAUDE.md` between `SDD:PROFILE:BEGIN/END`.
2. Apply the scaffolding, then verify that `commands.build`, `commands.test` and `commands.lint` are green.
3. Regenerate `README.md` from `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` set `project_name` and extend `labels` with the architectural areas of `package_layout` (`statuses` already include `Backlog` and `In Review`, set by `.claude/kit/setup.mjs`).
