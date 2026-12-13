<div align="center">

# <Project Name>

**<One-line tagline: what it does and for whom>**

[![Build](https://img.shields.io/badge/build-passing-brightgreen)](#)
[![Coverage](https://img.shields.io/badge/coverage-n%25-brightgreen)](#)
[![License](https://img.shields.io/badge/license-<SPDX>-blue)](LICENSE)
[![Spec-Driven](https://img.shields.io/badge/workflow-spec--driven-8A2BE2)](#-development-workflow)

[Features](#-features) · [Quickstart](#-quickstart) · [Architecture](#-architecture) · [Roadmap](docs/ROADMAP.md) · [Contributing](#-contributing)

</div>

---

## ✨ Features
- **<Feature>** — <value in one line>

## 🧱 Tech stack
| Component | Technology |
|-------|------------|
| Language / Runtime | … |
| Framework | … |
| Persistence | … |
| Testing | … |

## 🚀 Quickstart
```bash
# prerequisites: …
<install>
<build>
<test>
<run>
```

## 🏛️ Architecture
<Architectural style in 1 line> — details in [ADR](docs/adr/).
```mermaid
flowchart LR
  A[Adapter in] --> B[Application] --> C[Domain]
  B --> D[Port out] --> E[Adapter out]
```

## 📁 Project structure
```text
<essential tree>
```

## 🔁 Development workflow
Spec-driven: every user story follows **plan → interview → plan approval → feature branch → dev ⇄ verify → closure report → consolidate**.
| Artifact | Where |
|----------|-------|
| Functional spec | [docs/FUNCTIONAL_SPEC.md](docs/FUNCTIONAL_SPEC.md) |
| ADR | [docs/adr/](docs/adr/) |
| Changelog | [docs/CHANGELOG.md](docs/CHANGELOG.md) |
| Roadmap | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Task board | `backlog board` · `backlog browser` |

## 🤝 Contributing
Branch `feature/US-NNN-<slug>` · [Conventional Commits](https://www.conventionalcommits.org/) · PR to `main` after user story approval.

## 📄 License
<SPDX> — see [LICENSE](LICENSE).
