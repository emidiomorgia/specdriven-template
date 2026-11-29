---
name: sdd-bootstrap
description: Setup del progetto al primo plan SDD (CLAUDE.md §2 status UNSET). Intervista su stack, TDD, DDD, architettura e tooling; produce il Project Profile e la change CHG-001-project-setup con lo scaffolding.
---

# SDD · Bootstrap (CHG-001)

## Trigger
`CLAUDE.md §2` contiene `status: UNSET`. Il bootstrap si fonde con la prima richiesta: CHG-001 contiene sia il setup sia, se piccola, la prima feature. In caso contrario la feature diventa CHG-002.

## 1. Detection (brownfield)
Se esiste del codice, lancia `sdd-explorer` per inferire linguaggio, framework, build tool, struttura dei layer, test runner, lint e CI. Nell'intervista chiedi solo **conferma** o **delta** rispetto a quanto inferito.

## 2. Setup interview (AskUserQuestion, prima di `sdd-interview`)
Al massimo 3 chiamate da 4 domande ciascuna. Ometti le domande inferibili.

| Round | Domande |
|-------|---------|
| S1 · Prodotto e stack | tipo di prodotto (lib, CLI, API, web app, full-stack, mobile, worker) · linguaggio e runtime con versione · framework principale · mono o multi-repo / monorepo tool |
| S2 · Architettura | stile (layered, clean, hexagonal, modular monolith, microservices, vertical slice) · DDD (no, tactical, strategic+tactical) · persistenza (RDBMS, document, nessuna) e ORM o query builder · API style |
| S3 · Engineering | TDD (sì, test-after, no) e target di coverage · framework di test e tipi (unit, integration, e2e) · lint, format e type-check · CI provider, containerization, licenza, lingua dei docs |

Usa `preview` per mostrare l'albero dei package di ciascuno stile architetturale applicato al linguaggio scelto.

## 3. Output nel plan (CHG-001)
- **Project Profile** (blocco YAML da scrivere in `CLAUDE.md §2` all'esecuzione):

```yaml
status: SET
name: <name>
type: <product type>
language: <lang@version>
runtime: <runtime@version>
frameworks: [<...>]
architecture: <style>            # regole di dipendenza sotto
dependency_rules:
  - "<layer A> -> <layer B> consentito"
  - "<layer B> -> <layer A> vietato"
ddd: <no|tactical|strategic+tactical>
tdd: <true|false>
coverage_target: <n%>
test: { framework: <...>, types: [unit, integration] }
commands:                          # usati da developer e verifier
  install: "<cmd>"
  build: "<cmd>"
  test: "<cmd>"
  test_scoped: "<cmd con placeholder {path}>"
  lint: "<cmd>"
  format: "<cmd>"
source_layout: { src: "<path>", tests: "<path>" }
naming: { files: <convention>, classes: PascalCase, ... }
error_model: <exceptions|result>
docs_language: it
license: <SPDX>
ci: <provider|none>
```

- ADR obbligatori: `ADR-0001` stack e runtime, `ADR-0002` stile architetturale e regole di dipendenza, `ADR-0003` strategia di test (TDD sì/no). Gli ADR per DDD e persistenza si aggiungono se applicabili.
- Change set: scaffolding (manifest, config di build, lint, test, cartelle per layer, `.gitignore`, eventuale CI), più uno *walking skeleton* testato (1 test verde end-to-end sul layer più esterno).

## 4. Esecuzione (in Fase 4, task dedicati)
1. Scrivi il blocco Profile in `CLAUDE.md` tra `SDD:PROFILE:BEGIN/END`.
2. Applica lo scaffolding, poi verifica che `commands.build`, `commands.test` e `commands.lint` siano verdi.
3. Rigenera `README.md` da `.claude/kit/templates/project/README.md`.
4. In `backlog/config.yml` imposta `project_name` ed estendi `labels` con i layer architetturali.
