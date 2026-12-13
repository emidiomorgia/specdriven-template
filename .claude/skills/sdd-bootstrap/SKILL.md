---
name: sdd-bootstrap
description: Project setup at the first SDD plan (CLAUDE.md §2 status UNSET). Detailed interview of the tech lead on functional, architectural and technical choices; produces the Project Profile and the change CHG-001-project-setup with the scaffolding. The kit prescribes no style: every choice comes from the tech lead.
---

# SDD · Bootstrap (CHG-001)

## Trigger
`CLAUDE.md §2` contains `status: UNSET`. The bootstrap merges with the first request: CHG-001 contains both the setup and, if small, the first feature. Otherwise the feature becomes CHG-002.
CHG-001 is opened (`sdd-change-init` §A: branch, draft `plan.md`/`change-spec.md`) **before** the setup interview; detection (§1) may run before, read-only.

## 1. Detection (brownfield)
If code exists, launch `sdd-explorer` to infer language, framework, build tool, package structure, test runner, lint and CI. Every inferred fact becomes the first option of a question, labeled `(Detected)`: **never write it into the Profile without the tech lead's answer**.

## 2. Setup interview (AskUserQuestion, before `sdd-interview`)
The tech lead is the solution architect: the interview is **detailed** and **assumes nothing**.
- No cap on rounds; at most 4 questions per call. Continue until no point is open.
- Order: **F → A → T**. Each round covers one block below; a block may take several rounds.
- The kit ships **no catalogue** of architectural styles, modeling approaches or test orders: generate options from the stack and the answers given so far, each with its trade-off in `description`. Use `preview` to show the resulting package tree in the chosen language.
- Answers that open sub-questions (e.g. distributed topology → per-service modularity, communication) get a follow-up round.

| Block | Questions |
|-------|-----------|
| F · Functional | product vision and goal · actors and roles · core capabilities / use cases · key business rules and invariants · functional NFRs (i18n, a11y, audit, privacy) · explicit out of scope |
| A · Architecture | architectural style · topology (single deployable, modular, distributed; if distributed: modular or not, service boundaries, communication) · domain modeling approach (whether to adopt one, and which) · element roles used to classify classes/modules · package layout · dependency rules · persistence model and access · integration / API style · cross-cutting (authn/authz, observability, resilience, caching) |
| T · Technical | project type · language and runtime with version · frameworks · libraries · build and mono/multi-repo tooling · test strategy: order (test-first, test-after, none), types, framework, test file layout, test class and test method naming, coverage target · lint, format, type-check · error model · CI, containerization, license, docs language |

Closing: write the **F/A/T recap** (Functional · Architectural · Technical, one line per decision, human readable) followed by the full Profile (below) into CHG-001's draft `plan.md` (§0 and a `Project Profile` section), update the `⏱ Reading time` line, open the file in the editor and ask for confirmation with `AskUserQuestion` (`Confirm Profile` · `Edit (describe in Other)`), looping until confirmed. Chat carries only a short verdict.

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
- The scaffolding change set also goes through the design review (`sdd-design-review`); the plan shows it as table file / class / method · signature · abstract.

## 4. Execution (in Phase 4, dedicated tasks)
1. Write the Profile block into `CLAUDE.md` between `SDD:PROFILE:BEGIN/END`.
2. Apply the scaffolding, then verify that `commands.build`, `commands.test` and `commands.lint` are green.
3. Regenerate `README.md` from `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` set `project_name` and extend `labels` with the architectural areas of `package_layout`.
