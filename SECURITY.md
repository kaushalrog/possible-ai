# Security policy

## Supported versions

Only the latest `main` branch and the most recent tagged release receive security fixes during the prototype phase.

## Reporting a vulnerability

Please do not open a public issue for a vulnerability, credential, private URL, or exploit chain. Use GitHub's private vulnerability reporting for the repository when available. If it is unavailable, contact the maintainer through the email listed on the GitHub profile and include only the minimum information needed to reproduce the issue.

Include the affected commit or release, impact, reproduction steps, and a suggested mitigation when known. Do not attach real secrets or personal data.

We will acknowledge a report within seven days, investigate privately, and coordinate a fix and disclosure timeline with the reporter. This is a best-effort open-source process while the project is in prototype development.

## Security boundaries

- The browser prototype keeps saved cards and device-profile fields in local storage. It does not send them to a server.
- External source links are opened in a new tab with `noopener`-equivalent browser protections.
- GitHub Actions use read-only repository permissions for normal CI jobs.
- Dependency and CodeQL checks are enabled in GitHub Actions. A clean scan does not prove that the project has no vulnerabilities.
