# Rivojlanish bosqichlari (Stages)

> Faza 3. Har bosqich 1–3 kunlik ish. Har bosqich oxirida: VERSION + CHANGELOG + `docs_check.py` + git tag.
> Asos: `projects/mall-portal/inputs/tz/TZ_UZ_RU.md` (3-bo'lim MVP jadvali), `docs/RESEARCH.md` (tavsiya).

## Qanday bo'lingan

- **Har bosqich ishlaydigan versiya bilan tugaydi** va Vercel ga chiqariladi (Stage 1 dan boshlab
  jonli URL bor). Shunda muddat tugasa ham, oxirgi tugagan bosqich topshirsa bo'ladigan sayt bo'ladi.
- **Tartib:** avval xaridor ko'radigan qism (katalog, xarita, aksiyalar), keyin boshqaruv
  (admin, ijarachi kabineti), keyin bot va analitika. Sabab: TZ ning asosiy qadri "do'konni topib,
  xaritada ko'rish"; admin va bot shu ma'lumotlar ustiga quriladi.
- **Stack (hal qilindi, 2026-12-17):** Next.js + Payload CMS + Neon Postgres + Cloudflare R2 + grammY,
  Vercel. Tillar: o'zbek (lotin) va rus interfeysi, kirill faqat qidiruvda. Asosiy foydalanuvchi: xaridor
  (`docs/decisions.md`).
- **ASSUMPTION — demo ma'lumot:** o'ylab topilgan "Baraka" savdo markazi, 3 qavat: 1-qavat to'liq
  (10–15 do'kon), 2–3-qavatlar soddaroq. Haqiqiy rejalar buyurtmachida (`OPEN_QUESTIONS.md`).

| # | Bosqich | Versiya | Kun | TZ moduli |
|---|---|---|---|---|
| 1 | Poydevor va deploy | 0.1.0 | 1–2 | (texnik asos) |
| 2 | Do'konlar katalogi va kartochka | 0.2.0 | 2 | Katalog, Do'kon kartochkasi |
| 3 | Interaktiv qavat xaritasi | 0.3.0 | 2–3 | Interaktiv xarita |
| 4 | Bosh sahifa va aksiyalar | 0.4.0 | 1–2 | Bosh sahifa, Aksiyalar |
| 5 | Admin panel: rollar va audit | 0.5.0 | 2 | Admin panel |
| 6 | Ijarachi kabineti va moderatsiya | 0.6.0 | 2 | Admin panel (moderatsiya), TZ 5-bo'lim |
| 7 | Telegram bot | 0.7.0 | 2 | Telegram bot |
| 8 | Analitika | 0.8.0 | 1–2 | Analitika |
| 9 | Sifat, xavfsizlik va 1.0 | 1.0.0 | 1–2 | TZ 7–8-bo'limlar |

Jami: **14–20 ish kuni.** Topshiriq muddati 1–2 hafta, shuning uchun pastdagi "Kesish chizig'i"ga qarang.

---

## Stage 1 — Poydevor va deploy · 0.1.0
**Maqsad:** bo'sh, lekin jonli sayt: ikki tilli sahifa, baza ulangan, admin ochiladi, `/health` ishlaydi.
**Vazifalar:**
- [ ] Next.js + Payload loyihasini yaratish, `.env.example` (bo'sh qiymatlar), `.gitignore`
- [ ] Neon Postgres ulash, birinchi migration
- [ ] Ma'lumot modeli: `floors`, `units` (xona, SVG `id` bilan), `categories`, `stores` (`unit_id` orqali joy)
- [ ] `next-intl`: uz va ru, til almashtirgich; URL `/uz/...`, `/ru/...`
- [ ] `GET /api/health` → 200 va `VERSION`
- [ ] Test runner (Vitest) + bitta test; GitHub Actions da test
- [ ] Vercel ga deploy, URL ni README ga yozish
**Tayyor deb hisoblanadi (Definition of Done):**
- [ ] Jonli URL ochiladi, uz/ru almashadi, `/api/health` 200 qaytaradi
- [ ] `/admin` ga superadmin kira oladi
- [ ] Testlar CI da o'tadi; VERSION = 0.1.0, CHANGELOG, `git tag -a v0.1.0`

## Stage 2 — Do'konlar katalogi va kartochka · 0.2.0
**Maqsad:** xaridor do'konni nomi, kategoriyasi, qavati yoki kalit so'z bilan topib, kartochkasini ochadi.
**Vazifalar:**
- [ ] Seed skript: 8–10 kategoriya (erkaklar, ayollar, bolalar kiyimi, poyabzal, kosmetika...), 3 qavat, 25–30 demo do'kon
- [ ] Katalog sahifasi: qidiruv + kategoriya va qavat filtri (URL query da, ulashsa bo'ladi)
- [ ] Lotin/kirill qidiruv: saqlashda `search_text` (normal lotin), so'rovni ham shu shaklga o'tkazish
- [ ] Do'kon kartochkasi: rasm (R2), tavsif, ish vaqti, telefon (`tel:`), Telegram havolasi, qavat
- [ ] Har kartochkada "Xaritada ko'rish" tugmasi (hozircha qavat sahifasiga havola)
- [ ] SSR + metateglar (SEO), rasmlar lazy loading
**Tayyor deb hisoblanadi:**
- [ ] "Обувь", "oyoq kiyim", "оёқ кийим" bir xil natija beradi (test bilan)
- [ ] 360 px ekranda katalog va kartochka buzilmaydi
- [ ] Kartochka ma'lumotini admin o'zgartiradi va saytda ko'rinadi
- [ ] VERSION = 0.2.0, CHANGELOG, tag

## Stage 3 — Interaktiv qavat xaritasi · 0.3.0
**Maqsad:** qavatni tanlash, do'konni bosish yoki katalogdan kelganda u rang bilan ajralib turadi.
**Vazifalar:**
- [ ] 3 qavat uchun SVG chizish (Inkscape/Figma), har xona `id` = `unit.code` (masalan `F1-07`); SVGOMG bilan tozalash
- [ ] Xarita komponenti: inline SVG + `react-zoom-pan-pinch`, qavat almashtirgich
- [ ] `/map?store=<slug>`: to'g'ri qavat ochiladi, xona ajraladi, `getBBox()` bilan zoom, marker
- [ ] Xonani bosish → kichik kartochka (nom, kategoriya, "Batafsil")
- [ ] Katalog filtri bilan xarita bog'lanishi: kategoriya tanlanganda shu do'konlar ajraladi
- [ ] Klaviatura va screen reader: xonalar `role="button"`, `aria-label`
**Tayyor deb hisoblanadi:**
- [ ] Telefonda bosish to'g'ri do'konni ko'rsatadi (TZ qabul mezoni)
- [ ] Test: har bir do'konning `unit` i SVG da mavjud; SVG da do'konsiz `id` lar ro'yxati chiqadi ("noto'g'ri do'konni ko'rsatmaslik")
- [ ] VERSION = 0.3.0, CHANGELOG, tag

## Stage 4 — Bosh sahifa va aksiyalar · 0.4.0
**Maqsad:** bosh sahifadan 2–3 bosishda asosiy ma'lumot; aksiyalar bo'limi muddati tugaganda o'zi yopiladi.
**Vazifalar:**
- [x] `settings` (global): ish vaqti, manzil, telefon, ijtimoiy tarmoqlar, banner rasmlari/video
- [x] Bosh sahifa: banner, qidiruv maydoni, kategoriyalar, faol aksiyalar, manzil va xarita (Google/Yandex havola)
- [x] `promotions` kolleksiyasi: do'kon, sarlavha, shart, rasm, `starts_at`, `ends_at`, ixtiyoriy promokod
- [x] Aksiyalar sahifasi va do'kon kartochkasida uning aksiyalari
- [x] Muddat tekshiruvi so'rov darajasida (`ends_at > now()`), cron shart emas
**Tayyor deb hisoblanadi:**
- [x] Test: muddati o'tgan va hali boshlanmagan aksiya ko'rinmaydi
- [x] Mobil Lighthouse bosh sahifa uchun o'lchanib, natija yozib qo'yildi
- [ ] VERSION = 0.4.0, CHANGELOG, tag

## Stage 5 — Admin panel: rollar va audit · 0.5.0
**Maqsad:** har rol faqat o'z ishini qiladi, har o'zgarish jurnalga yoziladi.
**Vazifalar:**
- [ ] `users.role`: superadmin, content-manager, tenant, analyst; Payload access control qoidalari
- [ ] Audit log: kim, qachon, qaysi yozuv, nima o'zgardi (Payload hooks yoki versions)
- [ ] Admin kirishida rate limit va 2FA (superadmin/content-manager uchun; usuli Stage boshida tanlanadi)
- [ ] CSV import (do'konlar ro'yxati) — TZ 8-bo'lim
- [ ] Admin uchun qisqa qo'llanma `docs/` da
**Tayyor deb hisoblanadi:**
- [ ] Testlar: analyst hech narsani o'zgartira olmaydi; content-manager foydalanuvchi yarata olmaydi
- [ ] Do'kon tahriri audit log da ko'rinadi
- [ ] Mustaqil review (AGENTS.md 7: auth kodi) va natijasi yozildi
- [ ] VERSION = 0.5.0, CHANGELOG, tag

## Stage 6 — Ijarachi kabineti va moderatsiya · 0.6.0
**Maqsad:** ijarachi faqat o'z do'konini tahrirlaydi; o'zgarish admin tasdiqlamaguncha saytga chiqmaydi.
**Vazifalar:**
- [ ] `tenant` foydalanuvchi ↔ `store` bog'lanishi; boshqa do'konni ko'rish/tahrirlash taqiqlangan
- [ ] Draft → "tekshiruvga yuborish" → admin tasdiqlaydi/rad etadi (sabab bilan)
- [ ] Ijarachi tahrirlaydigan alohida maydonlar: tavsif, rasmlar, ish vaqti, kontaktlar, aksiyalar, mahsulot turlari/narx oralig'i
- [ ] Ijarachiga oddiy kabinet ko'rinishi (Payload admin ichida cheklangan menyu)
**Tayyor deb hisoblanadi:**
- [ ] Testlar: ijarachi A ijarachi B do'konini o'zgartira olmaydi; tasdiqlanmagan matn ommaviy API da yo'q
- [ ] Mustaqil review (ruxsatlar) yozildi
- [ ] VERSION = 0.6.0, CHANGELOG, tag

## Stage 7 — Telegram bot · 0.7.0
**Maqsad:** bot sayt bilan bir bazadan do'kon, aksiya va manzilni beradi va xaritaga olib boradi.
**Vazifalar:**
- [ ] grammY, webhook `/api/telegram` (secret token tekshiruvi), bot token faqat `.env` da
- [ ] Menyu: Do'kon topish, Qavatlar xaritasi, Aksiyalar, Biz haqimizda, Manzil/ish vaqti, Bog'lanish, Til
- [ ] Qidiruv natijasi: do'kon kartochkasi + "Xaritada ko'rish" (Mini App / web_app tugmasi → `/map?store=`)
- [ ] Foydalanuvchi tilini saqlash (faqat `telegram_id` va til; boshqa shaxsiy ma'lumot yo'q)
- [ ] Rate limit (bir foydalanuvchidan ko'p so'rov)
**Tayyor deb hisoblanadi:**
- [ ] Admin do'konni o'zgartirsa, bot darhol yangi ma'lumotni beradi
- [ ] Testlar: qidiruv handleri, webhook noto'g'ri secret bilan 401
- [ ] VERSION = 0.7.0, CHANGELOG, tag

## Stage 8 — Analitika · 0.8.0
**Maqsad:** marketing kun/hafta/oy kesimida nima qidirilgani va nima bosilganini ko'radi.
**Vazifalar:**
- [ ] `events` jadvali: `search` (so'rov + natija soni), `store_view`, `contact_click` (tel/telegram), `promo_view`, `map_open`, manba (site/bot)
- [ ] Kuki/shaxsiy ma'lumotsiz yozish; `/api/events` da rate limit va validatsiya
- [ ] Analyst/admin uchun hisobot sahifasi: kun/hafta/oy, top qidiruvlar, natijasiz qidiruvlar, top do'konlar, CSV eksport
- [ ] KPI: qidiruv → kartochka, kartochka → aloqa konversiyasi
**Tayyor deb hisoblanadi:**
- [ ] Test: davr bo'yicha agregatsiya to'g'ri hisoblaydi
- [ ] Analyst hisobotni ko'radi, lekin ma'lumot o'zgartira olmaydi
- [ ] VERSION = 0.8.0, CHANGELOG, tag

## Stage 9 — Sifat, xavfsizlik va 1.0 · 1.0.0
**Maqsad:** TZ qabul ssenariylari bo'yicha tekshirilgan, topshirsa bo'ladigan versiya.
**Vazifalar:**
- [ ] TZ 8-bo'lim ssenariylari bo'yicha e2e testlar (Playwright): qidiruv, filtr, qavat almashish, ikki til, aksiya muddati, ijarachi huquqlari, botdan saytga o'tish
- [ ] Mobil Lighthouse ≥ 80, sitemap, structured data (`ShoppingCenter`, `Store`)
- [ ] Maxfiylik siyosati sahifasi (matni ASSUMPTION, yurist tekshiruvi buyurtmachida)
- [ ] Xatolar monitoringi, zaxira nusxa va tiklash (Neon) — Faza 5 `docs/DEPLOY.md` ga
- [ ] README skrinshotlari
**Tayyor deb hisoblanadi:**
- [ ] Barcha e2e testlar o'tadi, Lighthouse natijasi README da
- [ ] VERSION = 1.0.0, CHANGELOG, tag → Faza 5 (Ship)

---

## Kesish chizig'i (muddat yetmasa)

Rejadagi ish 14–20 kun, topshiriq muddati 1–2 hafta. Taklif (dasturchi hal qiladi):

- **Albatta (demo yuragi):** Stage 1–4 (~7–9 kun). Bu bilan jonli katalog + xarita + aksiyalar bor.
  **Hal qilindi (2026-12-17):** dasturchi topshiriq uchun Stage 1–4 ga e'tibor qaratishga rozi bo'ldi; 5–9 vaqt qolsa.
- **Keyin:** Stage 5 → 7 → 6 → 8. Bot (7) ijarachi kabinetidan (6) oldin, chunki Toshkentda Telegram asosiy kanal.
- **Soddalashtirish mumkin:** 2FA ni faqat superadmin uchun; analitikada grafik o'rniga jadval;
  ijarachi botdan tahrirlash (TZ 4-bo'lim) — MVP dan keyin, ijarachi faqat veb-kabinet orqali.

## MVP dan tashqarida (TZ 9-bo'lim, 2–3-bosqich)

QR "Siz shu yerdasiz" va yo'l ko'rsatish, mahsulot katalogi, to'liq Mini App, tadbirlar, fikr-mulohaza,
buyurtma/bron, Click/Payme, yetkazib berish, loyalty, CRM/POS.
