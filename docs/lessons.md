# Lessons

One line per mistake that was corrected or gotcha that was found, plus the rule
that prevents it next time. Newest first.

<!--
- YYYY-MM-DD — <what happened> → Rule: <what we do from now on>
  e.g. 2026-12-20 — Deploy failed because .env was missing on the server → Rule: every new env var goes into .env.example in the same commit.
-->
- 2026-12-17 — The home search form overflowed a 360px phone by 22px (grid `1fr auto` with an input that has a minimum width) → Rule: in grids that hold inputs use `minmax(0,1fr)` and `min-width:0`; always measure `scrollWidth` at 360px.
- 2026-12-17 — `payload run script.ts` exited silently with no output → Rule: use top-level `await main()` in scripts run by `payload run`, and set `push: false` + run `payload migrate` first.
- 2026-12-17 — A drag on the map fired a click and selected a random room → Rule: on pan/zoom surfaces compare pointer-down and click positions and ignore clicks that moved more than ~6px.
- 2026-12-17 — Normalising `h`→`x` and `yo`→`o` changes words ("ayollar"→"aollar") → Rule: that is fine only because stored text and the query go through the same function; never compare normalised text with raw text.

- 2026-12-17 — Browser's automatic `/favicon.ico` request fell into the `[locale]` segment; the home page queried the DB with locale "favicon.ico" before the layout's notFound took effect → Rule: add a static `app/favicon.ico/route.ts` and check `hasLocale` before any data fetch in locale pages.
