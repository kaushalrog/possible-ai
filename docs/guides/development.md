# Development guide

## Commands

```bash
npm install            # install dependencies
npm run dev            # local Vite server
npm run check          # catalogue validation and production build
npm run test:unit      # Vitest domain tests
npm test               # fast repository tests
npm run test:e2e       # Playwright responsive and accessibility tests
npm run check:sources  # refresh source reachability manifest
npm run preview        # serve the production build locally
```

The API uses the locked Python environment described by `api/dev.txt`.

```bash
uv venv -p 3.11 .venv
uv pip sync api/dev.txt
.venv/bin/alembic upgrade head
.venv/bin/pytest -q
.venv/bin/ruff check api
.venv/bin/mypy api/app
.venv/bin/bandit -q -r api/app
.venv/bin/uvicorn api.app.main:app --reload
```

## Environment

The browser has no required environment variables. The API reads `POSSIBLE_DATABASE_URL` and `POSSIBLE_ALLOWED_ORIGINS`. Copy `.env.example` for local work and never commit credentials.

## Testing strategy

The fast checks protect catalogue invariants and run on every pull request. UI changes should also be manually checked at desktop and mobile widths, with keyboard navigation and a screen reader where practical. New compatibility logic should add focused unit tests for supported, unsupported, and unknown inputs.

## Release checklist

1. Run `npm run check` and `npm test`.
2. Review the diff and catalogue sources.
3. Update `CHANGELOG.md`.
4. Create a semantic-version tag only after the release checks pass.
5. Verify the public release page and attached artefacts after publishing.
