# Handoff — Stage 3 (interaktiv qavat xaritasi, 0.3.0)

> Yangi sessiya shu faylni birinchi o'qisin. Hech narsa o'chirilmaydi. Commit/push faqat Sobir ruxsati bilan.

**Branch:** `claude/stage-3-map` (`claude/stage-2-catalog` dan). **Holat:** kod tayyor, lokal tekshirilgan, COMMIT QILINMAGAN (ruxsat kutilmoqda).

## Bajarildi
- `web/scripts/gen-floor-svgs.mjs` → `web/public/floors/floor-1..3.svg` (demo plan: 12/10/12 xona; id = `units.code`, masalan `F1-03`). Haqiqiy reja kelganda faqat shu id qoidasi saqlansa kifoya.
- `src/lib/map.ts` (extractUnitIds, checkPlan, unitIndex), `src/components/FloorMap.tsx` (client: qavat tablari, kategoriya filtri, pan/zoom, marker, kartochka, URL sinxron), `/[locale]/map` sahifasi.
- `/map?store=slug` to'g'ri qavatni ochadi va xonaga zoom qiladi; `?floor=`, `?category=` ham ishlaydi. `/floors/[level]` endi xaritaga redirect.
- `unitCodeFor()` (`seed/demo-data.ts`) seed va testlar uchun umumiy.
- Tekshirildi: 16 test o'tdi (4 fayl), `tsc` toza, `next build` o'tdi, Playwright 360px: do'kon bo'yicha ochish, tap, qavat+kategoriya (sport → 2-qavatda 1 ta), bo'sh xona aria-label, gorizontal scroll yo'q, console xato yo'q.

## Eslatmalar
- `next dev/build` `web/AGENTS.md` ni o'zi yaratadi (untracked); commit qilinmaydi (Sobir hal qiladi, Stage 2 handoff 4-band).
- Lokal DB: `pg_ctlcluster 16 main start`, `baraka/baraka`, `web/.env` gitignored.
- Xonalarda hozir faqat kod (F1-03) ko'rinadi, do'kon nomi emas — keyingi yaxshilash (zoomda nom ko'rsatish).
- Testlar bo'sh xonalarni chop etadi (F1: 2 ta, F2: 2 ta bo'sh) — bu kutilgan.

## Qolgan
1. Haqiqiy qavat rejalari (Sobir/ijarachi) — SVG ga chizish, id qoidasi bilan.
2. Telefonda haqiqiy qurilmada qo'lda tekshirish (qabul mezoni).
3. Commit → tag `v0.3.0` — Sobir ruxsati bilan. Keyin Stage 4 (bosh sahifa, aksiyalar).
