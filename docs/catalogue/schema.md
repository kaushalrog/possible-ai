# Possibility card schema

The current catalogue is represented by the `Possibility` type in `src/data.ts`. A new card needs:

- A stable `id` and concise title.
- A user-facing subtitle and description.
- One category and one feasibility label.
- Difficulty, estimated time, and cost.
- Search tags.
- Device and software compatibility clues.
- Requirements and ordered build steps.
- Limitations and safety notes.
- At least one source with its source kind.
- A proof status that distinguishes documented, custom, and unverified paths.

## Evidence review

Prefer official documentation and original repositories. Cite prior art when it establishes that an idea already exists. Check links, licences, version constraints, and the date of any compatibility claim. Do not copy source text into the catalogue. Summarise it and preserve attribution.

Run `npm run check:sources` to refresh `src/access.json`. A `403` response means a host refused automated access and still needs human review. It is not evidence that a source is broken.

## Quality checklist

- [ ] The outcome is concrete and useful.
- [ ] The feasibility label matches the evidence.
- [ ] Requirements name relevant hardware and software versions.
- [ ] Steps are ordered and reversible where possible.
- [ ] Limitations include uncertainty and safety concerns.
- [ ] Sources are reachable and correctly attributed.
- [ ] The card is not a duplicate of an existing entry.
