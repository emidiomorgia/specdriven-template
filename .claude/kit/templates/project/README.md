<div align="center">

# <Project Name>

**<Tagline in una riga: cosa fa e per chi>**

[![Build](https://img.shields.io/badge/build-passing-brightgreen)](#)
[![Coverage](https://img.shields.io/badge/coverage-n%25-brightgreen)](#)
[![License](https://img.shields.io/badge/license-<SPDX>-blue)](LICENSE)
[![Spec-Driven](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-development-workflow)

[Features](#-features) · [Quickstart](#-quickstart) · [Architecture](#-architecture) · [Roadmap](docs/ROADMAP.md) · [Contributing](#-contributing)

</div>

---

## ✨ Features
- **<Feature>** — <valore in una riga>

## 🧱 Tech stack
| Layer | Tecnologia |
|-------|------------|
| Language / Runtime | … |
| Framework | … |
| Persistence | … |
| Testing | … |

## 🚀 Quickstart
```bash
# prerequisiti: …
<install>
<build>
<test>
<run>
```

## 🏛️ Architecture
<Stile architetturale in 1 riga> — dettagli in [ADR](docs/adr/).
```mermaid
flowchart LR
  A[Adapter in] --> B[Application] --> C[Domain]
  B --> D[Port out] --> E[Adapter out]
```

## 📁 Project structure
```text
<tree essenziale>
```

## 🔁 Development workflow
Spec-driven: ogni change segue **plan → interview → plan approval → feature branch → dev ⇄ verify → closure report → consolidate**.
| Artefatto | Dove |
|-----------|------|
| Functional spec | [docs/FUNCTIONAL_SPEC.md](docs/FUNCTIONAL_SPEC.md) |
| ADR | [docs/adr/](docs/adr/) |
| Changelog | [docs/CHANGELOG.md](docs/CHANGELOG.md) |
| Roadmap | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Task board | `backlog board` · `backlog browser` |

## 🤝 Contributing
Branch `feature/CHG-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · PR verso `main` dopo approvazione della change.

## 📄 License
<SPDX> — vedi [LICENSE](LICENSE).
