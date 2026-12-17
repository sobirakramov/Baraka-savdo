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

## 2026-12-17 — Split the MVP into 9 vertical stages: shopper side first, then admin, tenant, bot, analytics
Why: every stage ends with a deployed, working version, so if the 1–2 week deadline runs out the last tag is still a demo. The TZ's core value is "find a store and see it on the map" (TZ §3); admin, bot and analytics all read the same store data, so they come after it exists. Estimate is 14–20 working days, so Stages 1–4 (~7–9 days) are marked as the must-have cut line.
Rejected: building by layer (all models, then all API, then all UI) — nothing usable until the end; bot before map — the bot's "show on map" button needs the map page.
Revisit when: the developer picks a different stack in Phase 3, or the deadline changes.

## 2026-12-17 — Stack: Next.js + Payload CMS + Neon Postgres + Cloudflare R2 + grammY on Vercel; UI in Uzbek (Latin) and Russian, Cyrillic only in search; shopper is the primary user
Why: developer approved the Phase 2 recommendation ("hammasiga ha", 2026-12-17). One repo and one deploy for site, admin and bot; Payload gives roles, drafts and version history that TZ §5 asks for; all free tiers ($0 for the MVP).
Rejected: own admin + Supabase (more code for a 1–2 week deadline, free project pauses after 1 week idle); separate NestJS/Django backend (two deploys, risk of missing the deadline).
Revisit when: Vercel Hobby fair-use blocks a real commercial launch, or Payload cannot model the tenant moderation flow in Stage 6.

