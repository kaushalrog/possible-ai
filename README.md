# POSSIBLE.AI

[![CI](https://github.com/kaushalrog/possible-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/kaushalrog/possible-ai/actions/workflows/ci.yml)
[![CodeQL](https://github.com/kaushalrog/possible-ai/actions/workflows/codeql.yml/badge.svg)](https://github.com/kaushalrog/possible-ai/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b5cf6.svg)](LICENSE)

> A free-first, open-source atlas for discovering what AI can do with the devices and tools people already own.

POSSIBLE.AI helps people move from an interesting idea to a realistic build plan. It connects a desired outcome to device requirements, feasibility evidence, existing projects, implementation steps, and limitations. The project deliberately distinguishes AI from ordinary automation and avoids compatibility claims that have not been checked.

## What exists today

- A responsive possibility-card catalogue with 26 starter guides.
- Search, category filters, saved cards, and a local device profile.
- Detail views with requirements, ordered steps, limitations, and source links.
- Explicit feasibility labels for feasible, AI-assisted, AI-not-needed, and model-dependent paths.
- Local ranked discovery and related-guide suggestions without a model API.
- A transparent rules-based feasibility assessment in the UI and FastAPI service.
- Catalogue, TypeScript, Python, migration, lint, type, and security checks.
- No accounts, paid API requirement, or uploaded profile data in this prototype.

## Product direction

```mermaid
flowchart LR
  A[User goal] --> B[Possibility catalogue]
  B --> C[Feasibility and requirements]
  C --> D[Source and prior-art review]
  D --> E[Reproducible build guide]
  E --> F[Device-specific verification]
```

The long-term product is a personal possibility planner. It will match a goal to a user's actual devices and constraints, then explain what is documented, what is model-dependent, and what still needs testing.

## Quick start

Requirements are Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/kaushalrog/possible-ai.git
cd possible-ai
npm install
npm run dev
```

Open the local URL printed by Vite. A production build can be checked with:

```bash
npm run check
npm test
npm run preview
```

## Repository map

| Path                 | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| `src/`               | React application and catalogue data                      |
| `api/`               | FastAPI modular monolith, domain service, and migrations  |
| `scripts/`           | Repository validation scripts                             |
| `tests/`             | Fast Node.js checks for catalogue invariants              |
| `docs/architecture/` | System design and boundaries                              |
| `docs/catalogue/`    | Possibility-card schema and evidence rules                |
| `docs/guides/`       | Local development and contribution walkthroughs           |
| `.github/`           | CI, CodeQL, Dependabot, issue forms, and review templates |

## Catalogue and evidence standard

See [CATALOGUE.md](CATALOGUE.md) for the 26 starter cards and [the catalogue schema](docs/catalogue/schema.md) for contribution rules.

- A **documented path** is described by an original project or official documentation. It is not a claim that POSSIBLE.AI independently tested it.
- A **custom build** still needs implementation and testing.
- **Needs device verification** means the exact hardware, firmware, or operating system remains unconfirmed.
- “Not found” never means “nobody has built it.”
- Destructive device changes need backup and recovery instructions before they belong in a guide.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md) before opening an issue or pull request. Good contributions improve the product, add source-backed catalogue entries, correct compatibility evidence, improve accessibility, or strengthen tests and documentation.

## Security and privacy

The current prototype stores saved cards and the optional device profile in browser local storage. It does not upload profile data. The API exposes health, readiness, and a deterministic feasibility endpoint. It does not provide account sessions or accept arbitrary external URLs. Report vulnerabilities privately using the process in [SECURITY.md](SECURITY.md). CI uses least-privilege read permissions and runs CodeQL, dependency review, Bandit, Ruff, and mypy.

## Roadmap

- **v0.1.0** — Product foundation and discovery interface.
- **v0.2.0** — 26 possibility cards and evidence-oriented guide views.
- **v0.3.0** — Device profiles and deterministic compatibility engine. The first local rules engine is now available.
- **v0.4.0** — Research discovery and source records.
- **v0.5.0** — Implementation-guide system.
- **v0.6.0** — Authentication and personalisation.
- **v0.7.0** — Community contribution review.
- **v0.8.0** — Security and scale improvements.
- **v0.9.0** — Public beta.
- **v1.0.0** — Stable public release.

## Licence

Original code is available under the [MIT Licence](LICENSE). Catalogue sources remain the property of their original authors. Review the licence of every external project before redistributing or adapting it.
