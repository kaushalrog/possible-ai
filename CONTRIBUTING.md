# Contributing to POSSIBLE.AI

Thank you for helping make practical AI ideas easier to understand and reproduce. Contributions are welcome in the application, catalogue research, accessibility, testing, and documentation.

## Before you start

1. Search existing issues and pull requests.
2. Open an issue for a new feature, catalogue entry, or compatibility investigation.
3. For small documentation or bug fixes, a pull request can be enough when the intent is clear.
4. Never include credentials, private device data, or exploit details in an issue or pull request.

## Local setup

```bash
npm install
npm run dev
```

Before opening a pull request, run:

```bash
npm run check
npm test
```

## Catalogue contributions

Use the New possibility issue form or make a focused change to the catalogue. Every card should include a clear user outcome, feasibility label, device and software requirements, ordered steps, limitations, cost or effort estimate, and links to original sources. State whether the source is official documentation, an existing project, or prior art. The [example card](docs/catalogue/example-card.md) shows one complete, source-backed card and how to record test evidence.

Do not describe an idea as verified when only a related implementation was found. Include the model, firmware, operating system, and test date whenever compatibility is known.

## Pull requests

Use a feature branch and keep each pull request focused. The pull request template asks for tests, screenshots for UI work, security and performance implications, documentation updates, and known limitations. Substantial changes should link to an issue and add regression coverage.

Commit subjects should be short and descriptive. Conventional Commit prefixes are encouraged, for example `feat(catalogue): add local subtitle guide`, `fix(search): preserve saved filter`, `test(catalogue): validate card metadata`, or `docs(architecture): explain evidence flow`.

## Review principles

Reviewers will look for accurate claims, reproducible steps, accessible UI, source attribution, safe defaults, and tests that protect the changed behaviour. The project values honest uncertainty over impressive but unsupported claims.
