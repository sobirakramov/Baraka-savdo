# Handoff — Stage 1 (poydevor va deploy, 0.1.0)

> Yangi sessiya shu faylni birinchi o'qisin. Har ish tugaganda yangilanadi. Hech narsa o'chirilmaydi.

**Branch:** `claude/project-thread-0w0ofk` (main dan). **Holat:** boshlandi, kod hali yo'q.
**Qarorlar:** asosiy foydalanuvchi — xaridor; nom "Baraka"; uz-lotin + ru (kirill faqat qidiruvda); stack Next.js + Payload + Neon + R2 + Vercel.
**Reja:** ilova `web/` papkasida (shablon fayllari aralashmasin). Manba: STAGES.md (`/mnt/project-files/planning/STAGES.md`), RESEARCH (branch `claude/project-thread-bzbwyv`), PRD (branch `claude/project-thread-yd2x7w`).

## Topilmalar (qayta urinmaslik uchun)
- `npx create-payload-app` bu muhitda TTY yo'qligi sababli ishlamaydi (`uv_tty_init EINVAL`).
- GitHub'dagi `templates/blank` `workspace:*` bog'liqliklardan foydalanadi, to'g'ridan nusxalab bo'lmaydi. Variant: Payload'ni qo'lda `npm i` bilan o'rnatish.

## Keyingi qadam
1. `web/` ga Next.js + Payload qo'lda o'rnatish (Postgres adapter).
2. Sobirdan kerak: Neon DB va Vercel akkaunti (parol/kalitni chatga YOZMASIN, faqat env sozlamalariga).
