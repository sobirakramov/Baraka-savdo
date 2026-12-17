# Changelog

Notable changes to this project. Newest first. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions: [SemVer](https://semver.org/).

<!--
Every release (end of a stage) gets one entry. The version in parentheses equals the VERSION file.

## YYYY-MM-DD — Short description (X.Y.Z)
Source: <who asked>, <date> (<their words or the reason>)

### Added
- One item per bullet; the first line stands alone.
### Changed
### Fixed
### Removed

Then: git tag -a vX.Y.Z -m "Short description" && git push --tags
-->

## 2026-12-17 — Store catalog and store card (0.2.0)
Source: Sobir, 2026-12-17 (Stage 2 of docs/STAGES.md)

### Added
- Catalog page `/[locale]/stores` with search, category and floor filters kept in the URL
- Latin/Cyrillic search: `search_text` is saved on every store and the query is normalised the same way
- Store card with description, hours, `tel:` and Telegram links, and a "show on map" link to the floor page
- Placeholder floor page `/[locale]/floors/[level]` (real map comes in Stage 3)
- Seed script `npm run seed`: 3 floors, 10 categories, 30 demo stores (adds only, never deletes)
- Media collection, store contact fields, category keywords, first database migration

