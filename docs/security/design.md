# Planner boundaries and acceptance checklist

The starter has one browser component, 26 typed records, a placeholder request reply, uncaught storage writes and a clear button that leaves device fields behind. CI counts Markdown rows independently of the actual catalogue. Keep stable guide IDs, original instructions and familiar search, save and category actions.

1. **Discovery** — bundle curated records and local artwork. Rank by matching terms first, then profile fit. No match gives an explicit coverage gap. A deep link contains only a public ID.
2. **Assessment** — pure functions consume one card, route constraints and optional profile. Return verdict, compatibility, confidence, missing checks and blockers. Absence of a specification is unknown. A reported successful test applies only to that run.
3. **Workspace** — browser owns a versioned snapshot of profile, bookmarks, follows, history and dated build actions. Account sync is explicit and revision checked. A failed write must be visible. No device telemetry.
4. **Research** — curated URLs are links. Live lookup takes public catalogue terms only. Results are untrusted metadata with bounded size, no redirects, no executable instructions. Optional local inference can only reorder known candidates.
5. **Service** — one same-origin FastAPI deployment, SQLAlchemy repositories, Alembic, SQLite for local testing and PostgreSQL for shared use. Serve static assets separately or from the same origin. No mandatory API for guest use.
6. **Acceptance** — check catalogue integrity, rule boundaries, storage errors, browser keyboard and touch journeys, contrast, DB ownership and concurrency, identity and provider failures. Inspect CI and diff before merge. Keep lab data separate from real-user performance.

## Threat model before implementation

| Boundary                     | Risk                                               | Control and verification                                                                                                                               |
| ---------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Browser to identity provider | Login replay, fixation, account enumeration        | OIDC code with PKCE, validated issuer and nonce, one-use state, rotate session, generic errors. Delegate password protection and recovery to provider. |
| Browser to API               | Forged writes, cross-user reads, privilege drift   | HttpOnly opaque session, expiry and revocation, exact Origin and custom header, server-owned identity and roles, scoped queries and two-user tests.    |
| Community to reviewer        | Untrusted markup, private data, unsafe files       | Text-only review, no upload or arbitrary URL fetch endpoint, no automatic publication. Never put raw payloads in logs.                                 |
| Public metadata to UI        | Redirects, network pivoting, instruction injection | Fixed HTTPS provider, restrict destinations and timeouts, render text only. Keep inference separate. Require egress controls on shared hosts.          |
| Deployment                   | Resource exhaustion and leakage                    | Bound request sizes, rates and queries. TLS at ingress. Protect DB, backups and CI secrets. Limit PR permissions.                                      |

Use [ASVS 5](https://asvs.owasp.org/), [web risks](https://owasp.org/Top10/2025/) and [API risks](https://owasp.org/API-Security/) as review references. This checklist is a design record, not certification.
