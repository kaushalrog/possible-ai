# Development guide

## Commands

```bash
npm install            # install dependencies
npm run dev            # local Vite server
npm run check          # catalogue validation and production build
npm test               # fast repository tests
npm run preview        # serve the production build locally
```

## Environment

The current prototype has no required environment variables. Do not commit `.env` files or API keys. If a future integration needs configuration, add a documented `.env.example` containing placeholders only.

## Testing strategy

The fast checks protect catalogue invariants and run on every pull request. UI changes should also be manually checked at desktop and mobile widths, with keyboard navigation and a screen reader where practical. New compatibility logic should add focused unit tests for supported, unsupported, and unknown inputs.

## Release checklist

1. Run `npm run check` and `npm test`.
2. Review the diff and catalogue sources.
3. Update `CHANGELOG.md`.
4. Create a semantic-version tag only after the release checks pass.
5. Verify the public release page and attached artefacts after publishing.
