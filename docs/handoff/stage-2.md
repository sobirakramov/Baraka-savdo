# Handoff — Stage 2 (katalog va do'kon kartochkasi, 0.2.0)

> Yangi sessiya shu faylni birinchi o'qisin. Hech narsa o'chirilmaydi. Commit/push faqat Sobir ruxsati bilan.

**Branch:** `claude/stage-2-catalog` (Stage 1 skeleti `claude/project-thread-0w0ofk` dan). **Holat:** kod tayyor, lokal tekshirilgan, COMMIT QILINMAGAN (ruxsat kutilmoqda).

## Bajarildi
- Kolleksiyalar: Media (yangi), Stores (+image, hours, phone, telegram, searchText + beforeChange hook), Categories (+keywords), hammasida public read.
- `src/lib/search.ts` (lotin/kirill normalizatsiya) + testlar; `src/lib/data.ts` (so'rovlar).
- Sahifalar: `/[locale]/stores` (q, category, floor URL da), `/stores/[slug]` (SEO metadata, tel:, t.me), `/floors/[level]` (Stage 3 gacha vaqtincha ro'yxat), umumiy layout + til almashtirgich + `globals.css`.
- Seed: `npm run seed` (3 qavat, 10 kategoriya, 30 do'kon; faqat qo'shadi). Birinchi migration: `src/migrations/*stage2_catalog*`.
- Tekshirildi: 11 test o'tdi, `next build` o'tdi, "Обувь"/"oyoq kiyim"/"оёқ кийим" = 3 ta natija (haqiqiy DB da), 360px da gorizontal scroll yo'q.
- VERSION=0.2.0, web/package.json=0.2.0, CHANGELOG, decisions, lessons, LEARNING yangilandi.

## Lokal ishga tushirish
`pg_ctlcluster 16 main start`; DB `baraka`/user `baraka` (lokal, parol faqat lokal); `web/.env` (gitignored): `DATABASE_URL=postgres://baraka:baraka@localhost:5432/baraka`, `PAYLOAD_SECRET=...`. Keyin `cd web && npx payload migrate && npm run seed && npm run dev`.

## Qolgan
1. Rasmlar R2 ga (hozir lokal disk) — Sobirda Cloudflare akkaunti kerak.
2. Neon + Vercel (Stage 1 dan qolgan), migration ni Neon ga.
3. `/admin` da superadmin yaratib, do'kon ma'lumotini o'zgartirib saytda ko'rinishini tekshirish (qabul mezoni, qo'lda).
4. `web/AGENTS.md` — `next build` o'zi yaratgan fayl, commit qilish kerakmi — Sobir hal qiladi.
5. Tag `v0.2.0` — commit dan keyin, Sobir ruxsati bilan.
