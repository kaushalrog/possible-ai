# API overview

The API is a modular monolith. The browser does not need it for public catalogue browsing or local feasibility checks. It provides a boundary for future accounts, persistence, research jobs, and server-side policy checks.

## Run locally

```bash
uv venv -p 3.11 .venv
uv pip sync api/dev.txt
.venv/bin/alembic upgrade head
.venv/bin/uvicorn api.app.main:app --reload
```

## Endpoints

### `GET /healthz`

Returns process health without touching the database.

```json
{"status":"ok"}
```

### `GET /readiness`

Runs a database probe. A deployment should use this endpoint for readiness, while `/healthz` is suitable for process liveness.

### `POST /api/v1/feasibility`

Accepts a catalogue feasibility label, proof status, requirements, and an optional local device profile. It returns a verdict, confidence, reasons, and missing checks. The endpoint is deterministic and does not call an LLM.

The current API intentionally has no account or external-URL endpoint. Add those only with an identity, ownership, SSRF, retention, and audit design.
