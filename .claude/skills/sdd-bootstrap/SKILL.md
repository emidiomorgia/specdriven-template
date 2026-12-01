---
name: sdd-bootstrap
description: Project setup at the first SDD plan (CLAUDE.md §2 status UNSET). Interview on stack, TDD, DDD, architecture and tooling; produces the Project Profile and the change CHG-001-project-setup with the scaffolding.
---

# SDD · Bootstrap (CHG-001)

## Trigger
`CLAUDE.md §2` contains `status: UNSET`. The bootstrap merges with the first request: CHG-001 contains both the setup and, if small, the first feature. Otherwise the feature becomes CHG-002.

## 1. Detection (brownfield)
If code exists, launch `sdd-explorer` to infer language, framework, build tool, layer structure, test runner, lint and CI. In the interview ask only for **confirmation** or a **delta** versus what was inferred.

## 2. Setup interview (AskUserQuestion, before `sdd-interview`)
At most 3 calls of 4 questions each. Omit inferable questions.

| Round | Questions |
|-------|-----------|
| S1 · Product and stack | product type (lib, CLI, API, web app, full-stack, mobile, worker) · language and runtime with version · main framework · mono- or multi-repo / monorepo tool |
| S2 · Architecture | style (layered, clean, hexagonal, modular monolith, microservices, vertical slice) · DDD (no, tactical, strategic+tactical) · persistence (RDBMS, document, none) and ORM or query builder · API style |
| S3 · Engineering | TDD (yes, test-after, no) and coverage target · test framework and types (unit, integration, e2e) · lint, format and type-check · CI provider, containerization, license, docs language |

Use `preview` to show the package tree of each architectural style applied to the chosen language.

## 3. Output in the plan (CHG-001)
- **Project Profile** (YAML block to write into `CLAUDE.md §2` at execution):

```yaml
status: SET
name: <name>
type: <product type>
language: <lang@version>
runtime: <runtime@version>
frameworks: [<...>]
architecture: <style>            # dependency rules below
dependency_rules:
  - "<layer A> -> <layer B> allowed"
  - "<layer B> -> <layer A> forbidden"
ddd: <no|tactical|strategic+tactical>
tdd: <true|false>
coverage_target: <n%>
test: { framework: <...>, types: [unit, integration] }
commands:                          # used by developer and verifier
  install: "<cmd>"
  build: "<cmd>"
  test: "<cmd>"
  test_scoped: "<cmd with {path} placeholder>"
  lint: "<cmd>"
  format: "<cmd>"
source_layout: { src: "<path>", tests: "<path>" }
naming: { files: <convention>, classes: PascalCase, ... }
error_model: <exceptions|result>
docs_language: en
license: <SPDX>
ci: <provider|none>
```

- Mandatory ADRs: `ADR-0001` stack and runtime, `ADR-0002` architectural style and dependency rules, `ADR-0003` test strategy (TDD yes/no). ADRs for DDD and persistence are added where applicable.
- Change set: scaffolding (manifest, build config, lint, test, per-layer folders, `.gitignore`, optional CI), plus a tested *walking skeleton* (1 green end-to-end test on the outermost layer).

## 4. Execution (in Phase 4, dedicated tasks)
1. Write the Profile block into `CLAUDE.md` between `SDD:PROFILE:BEGIN/END`.
2. Apply the scaffolding, then verify that `commands.build`, `commands.test` and `commands.lint` are green.
3. Regenerate `README.md` from `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` set `project_name` and extend `labels` with the architectural layers.
