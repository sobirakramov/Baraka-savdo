# Handoff — Stage 1 (poydevor va deploy, 0.1.0)

> Yangi sessiya shu faylni birinchi o'qisin. Har ish tugaganda yangilanadi. Hech narsa o'chirilmaydi.

**Branch:** `claude/project-thread-0w0ofk` (main dan). **Holat:** boshlandi, kod hali yo'q.
**Qarorlar:** asosiy foydalanuvchi — xaridor; nom "Baraka"; uz-lotin + ru (kirill faqat qidiruvda); stack Next.js + Payload + Neon + R2 + Vercel.
**Reja:** ilova `web/` papkasida (shablon fayllari aralashmasin). Manba: STAGES.md (`/mnt/project-files/planning/STAGES.md`), RESEARCH (branch `claude/project-thread-bzbwyv`), PRD (branch `claude/project-thread-yd2x7w`).

## Topilmalar (qayta urinmaslik uchun)
- `npx create-payload-app` bu muhitda TTY yo'qligi sababli ishlamaydi (`uv_tty_init EINVAL`).
- GitHub'dagi `templates/blank` `workspace:*` bog'liqliklardan foydalanadi, to'g'ridan nusxalab bo'lmaydi. Variant: Payload'ni qo'lda `npm i` bilan o'rnatish.

## Bajarildi (branch claude/project-thread-0w0ofk, dev dan keyin)
- `web/`: Next.js 16 + Payload 3.97 (Postgres adapter) + next-intl (uz/ru). Kolleksiyalar: users, floors, units, categories, stores.
- `/uz`, `/ru` sahifasi, `/api/health` (200 + versiya) lokal tekshirildi; `next build` o'tdi (soxta DATABASE_URL bilan).
- Vitest testi + `.github/workflows/ci.yml`.
- Test hozir QIZIL: web versiyasi 0.1.0, ildizdagi VERSION esa 0.0.0. Reliz oxirida VERSION=0.1.0 qilinadi (maqsadli qo'riqchi).

## Qolgan (2026-12-17 kechki holat)
- Neon loyihasi yaratilgan (Frankfurt, faqat Postgres). `DATABASE_URL` Sobirda; chatga yozilmaydi.
- Migratsiyalar `web/src/migrations/` da tayyor; `build` = `payload migrate && next build` (branch claude/stage-2-catalog, 4bc7be5).
- Kutilmoqda: Sobir Vercel'da import qiladi (Root Directory `web`, branch `claude/stage-2-catalog`, env: DATABASE_URL, PAYLOAD_SECRET), Deploy bosadi, URL yuboradi. Vercel funksiya hududi Frankfurt (fra1) bo'lsin.
- Lokal migrate/seed/dev kompyuterdagi alohida thread'da (Sobir PC, `Desktop\Baraka-savdo`). Lokal nusxa faqat ko'rish uchun; kod o'zgarishi bulutda.
- Keyin: `/api/health` ni jonli URL da tekshirish, URL ni README ga yozish, VERSION=0.1.0, CHANGELOG, docs_check.py, tag v0.1.0.
