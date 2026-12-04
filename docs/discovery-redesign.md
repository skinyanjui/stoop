# Mobile-first discovery

## Decisions
- One search, category scroller, compact date/location context, and progressive advanced filters.
- Cards show photo, save, distance (only with known origin), item tags, and one schedule. No title, address, payment or directions duplication. Keep canonical persisted title (optional seller input, fallback sale type).
- Garage / Map / List / Saved / Account navigation on mobile. Desktop grid and map are separate presentations of shared filter state.
- Retain established theme tokens and Firebase schema; no database migration.
- Use existing manual item and category data. AI photo recognition is not implemented in this release.
- Use existing date/time formatting. Do not claim open-now status across locations without authoritative sale time zone support.
- Existing ad feed, geocoding, account, legal and listing CRUD paths retained. The sale detail surface is full-height on mobile and grid view; existing create/account dialogs remain.

## Acceptance checklist
- [ ] Verify mobile widths 320, 375, 390 and desktop widths 768, 1024, 1440.
- [ ] Keyboard category scrolling, active categories, date changes, advanced filters and reset.
- [ ] Save independently of opening detail; keyboard activation and focus recovery.
- [ ] Swipe photos; distance overlay and approximate marker, no distance if no origin.
- [ ] Map/grid switching preserves query, filters and geographic bounds; map selection works.
- [ ] Saved scope and empty/error/loading behavior.
- [ ] Title optional, persisted fallback passes existing cloud rules.
- [ ] Details directions link, calendar, sharing, reporting and account/CRUD.
- [ ] Sponsored placements, no overlap and no misleading claims.
- [ ] Run typecheck, build, backend tests and browser QA before release.

No runtime verification or deployment has been performed from this session.
