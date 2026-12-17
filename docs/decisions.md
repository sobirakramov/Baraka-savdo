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
