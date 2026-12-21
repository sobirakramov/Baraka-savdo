# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

<!--
## YYYY-MM-DD — <the decision, one line>
Why: <the reason, with the number or evidence that settled it>
Rejected: <alternatives and why not>
Revisit when: <the condition that would change it>
-->

## 2026-12-18 — Media storage: Vercel Blob instead of Cloudflare R2 (supersedes the R2 part of the 2026-12-17 stack entry)
Why: Vercel serverless has no persistent disk, so uploaded images must live elsewhere. Vercel Blob has an official Payload plugin (`@payloadcms/storage-vercel-blob`), is set up in the same Vercel project with one token (`BLOB_READ_WRITE_TOKEN`) and a free Hobby tier, and needs no separate account or card. R2 would need a Cloudflare account, bucket, S3 keys and a public domain.
Rejected: Cloudflare R2 (more setup, extra account; the original plan); local disk (files vanish on Vercel).
Revisit when: the Blob free quota is hit or media must be served from our own domain/CDN; then move to R2 via the S3 plugin.

## 2026-12-17 — Floor map: generated demo SVGs, rooms found by `id`, zoom via zoomToElement
Why: Real plans are not available yet, so a script draws 3 demo floors (12/10/12 rooms) whose `id` equals `units.code`; real plans drawn later only need the same id rule, no code change. The SVG is read on the server and inlined (trusted own file), the client paints classes/roles on `.unit` elements, and react-zoom-pan-pinch `zoomToElement` replaces manual `getBBox` math.
Rejected: image + hotspots (blurry on zoom); MapLibre/SaaS (overkill for one mall, paid).
Revisit when: the mall provides a real plan, or navigation (route between shops) is requested.

## 2026-12-17 — Catalog search: normalised `search_text` column, not full-text/Elasticsearch
Why: 30 stores (a real mall has hundreds). One normalised Latin string per store makes "Обувь", "oyoq kiyim" and "оёқ кийим" match (tested), with no extra service.
Rejected: Postgres full-text search (needs per-language dictionaries; uz has none), Algolia/Meilisearch (extra paid/hosted service for a small catalogue).
Revisit when: more than ~2,000 stores or typo-tolerant ("did you mean") search is required.

## 2026-12-17 — Schema changes through migrations (`push: false`), local dev DB is Postgres 16
Why: Payload's dev auto-push asks interactive questions; in a non-TTY shell it hung silently. Migrations are also what runs on Neon, so dev and production match.
Rejected: auto push (hangs here, hides schema changes from git).
Revisit when: never for production; may enable push for throwaway prototypes only.

## 2026-12-17 — Stack: Next.js + Payload CMS (free tiers)
Why: Developer accepted the recommendation from the Phase 2 research (docs/RESEARCH.md on the research branch). Next.js gives server rendering for SEO (TZ §6); Payload gives the admin panel, roles and content editing without writing them from scratch.
Rejected: Other options compared in docs/RESEARCH.md.
Revisit when: Payload cannot cover tenant moderation or audit needs, or free hosting limits are hit.

## 2026-12-17 — UI in Uzbek (Latin) and Russian; Cyrillic Uzbek supported only in search
Why: Developer decision (OPEN_QUESTIONS #14). TZ §6 asks for Latin+Cyrillic search and Russian; a full Cyrillic UI adds a third translation set for little gain.
Rejected: Full Cyrillic UI; Uzbek only.
Revisit when: The stakeholder asks for a Cyrillic interface.

## 2026-12-17 — Primary user is the shopper; demo mall name is "Baraka"
Why: Developer decision (OPEN_QUESTIONS #17, #18). Voice messages focus on helping visitors find stores; tenant and admin tools serve that goal.
Rejected: Tenant-first design.
Revisit when: The stakeholder says tenant self-service is the main goal.

## 2026-12-17 — Treat "to'lov moslashgan" (voice message 2) as "fully responsive", not online payment
Why: The sentence lists phone, tablet and computer right before it; the TZ puts payments (Click/Payme) in stage 3 only. Auto-transcription likely misheard "to'liq". Marked ASSUMPTION A2 in PRD, OPEN_QUESTIONS #7.
Rejected: Adding online payment to MVP — contradicts TZ §9 and adds legal/technical checks.
Revisit when: The stakeholder says payments are wanted in the first release.

## 2026-12-17 — Products and prices are not in the MVP; store card shows only "product types" text
Why: TZ contradicts itself (§3 MVP table and §9 put the product catalog in stage 2; §5 and voice message 2 mention prices). Catalog roughly doubles the work; deadline is 1–2 weeks. Marked ASSUMPTION A3, OPEN_QUESTIONS #6.
Rejected: Full product catalog in MVP — too big for the deadline, and the TZ says marketplace needs proven economics first.
Revisit when: The stakeholder confirms tenants must publish prices at launch.

## 2026-12-17 — Demo MVP covers the full TZ MVP (all 8 modules), not a reduced cut
Why: Developer's choice on the scope question (OPEN_QUESTIONS #13). Overrides the AI recommendation ("site + simple admin; bot, moderation, audit, analytics if time allows").
Rejected: Site + admin only (AI recommendation, safer for 1–2 weeks); site + admin + bot.
Revisit when: After the first build stage, if the pace shows the remaining modules will not fit the deadline — then cut from the end of STAGES.md, keeping each finished stage working.
## 2026-12-17 — Start Phase 2 (research) before Phase 1 (brainstorm) is finished
Why: The developer started the research thread directly; research does not write application code and its findings (map approaches, stack limits) will feed the brainstorm and PRD. Developer override of the phase order in AGENTS.md.
Rejected: Blocking research until docs/PRD.md v1 exists — would stall the project for no gain.
Revisit when: Phase 1 is done; re-check docs/RESEARCH.md against the PRD and update it if the scope changed.
## 2026-12-17 — Split the MVP into 9 vertical stages: shopper side first, then admin, tenant, bot, analytics
Why: every stage ends with a deployed, working version, so if the 1–2 week deadline runs out the last tag is still a demo. The TZ's core value is "find a store and see it on the map" (TZ §3); admin, bot and analytics all read the same store data, so they come after it exists. Estimate is 14–20 working days, so Stages 1–4 (~7–9 days) are marked as the must-have cut line.
Rejected: building by layer (all models, then all API, then all UI) — nothing usable until the end; bot before map — the bot's "show on map" button needs the map page.
Revisit when: the developer picks a different stack in Phase 3, or the deadline changes.

## 2026-12-17 — Stack: Next.js + Payload CMS + Neon Postgres + Cloudflare R2 + grammY on Vercel; UI in Uzbek (Latin) and Russian, Cyrillic only in search; shopper is the primary user
Why: developer approved the Phase 2 recommendation ("hammasiga ha", 2026-12-17). One repo and one deploy for site, admin and bot; Payload gives roles, drafts and version history that TZ §5 asks for; all free tiers ($0 for the MVP).
Rejected: own admin + Supabase (more code for a 1–2 week deadline, free project pauses after 1 week idle); separate NestJS/Django backend (two deploys, risk of missing the deadline).
Revisit when: Vercel Hobby fair-use blocks a real commercial launch, or Payload cannot model the tenant moderation flow in Stage 6.

## 2026-12-17 — Promotion expiry is checked inside the query (startsAt <= now < endsAt), not by a cron job or a status field
Why: a stored "active" flag can be wrong if a job is late; a date filter in the query is always right and needs no scheduler on Vercel Hobby. Verified live: setting `ends_at` to the past dropped the list from 4 to 3 promotions on the next request.
Rejected: cron that flips a status (extra moving part, can lag); deleting expired promotions (loses history for analytics in Stage 8).
Revisit when: promotion pages are cached/static (then add revalidation by the nearest `endsAt`), or the list grows so large that the date filter needs a composite index.
