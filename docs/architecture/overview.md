# Architecture overview

## Context

POSSIBLE.AI is currently a static Vite application. It presents a curated catalogue of practical AI and automation ideas without requiring accounts, a backend, or paid model APIs.

## Current design

```mermaid
flowchart TB
  Browser[Browser] --> App[React application]
  App --> Data[src/data.ts catalogue]
  App --> Storage[Browser localStorage]
  Sources[External source links] --> Browser
```

The application owns presentation state such as search, filters, modal views, and the optional local profile. Catalogue records are checked into source control so changes can be reviewed like code. Local storage is used only for saved card IDs and profile fields.

## Boundaries

- No credentials or profile data leave the browser in the current prototype.
- The catalogue does not claim that a documented path works on every model.
- External sources remain authoritative for their own projects, licences, and compatibility details.
- A future API or account system must define retention, deletion, authentication, and consent before it is introduced.

## Planned evolution

The next architecture step is a deterministic compatibility package that consumes a user device profile and structured requirement predicates. A later research service can add source freshness and provenance without changing the card-view contract. Model calls should remain optional and explainable.
