# Research

> Faza 2. Har bir fakt manba havolasi va tekshirilgan sana bilan. Faktlar va fikrlar alohida.
> Fikr / xulosa bo'lgan joylar **(fikr)** deb belgilangan.

- **Sana:** 2026-12-17
- **Asos:** `projects/mall-portal/inputs/` (3 ta ovozli xabar + TZ). `docs/PRD.md` hali to'ldirilmagan
  (Faza 1 tugamagan), shuning uchun research to'g'ridan-to'g'ri TZ ga tayangan.
- **Qanday qidirildi:** web search (EN/RU/UZ so'rovlar: "Tashkent mall interactive map",
  "Mappedin vs MapsIndoors pricing", "react svg pan zoom", "Vercel Hobby limits" va h.k.),
  so'ng rasmiy sahifalar (vendor docs, npm registry) to'g'ridan-to'g'ri ochildi.
  Ishonch tartibi: rasmiy hujjat > npm registry > mustaqil maqola > vendor taqqoslash sahifasi
  (vendor o'zini maqtaydi, shuning uchun uning raqobatchilar haqidagi gapi ehtiyotkorlik bilan olinadi).

## 1. O'xshash loyihalar

| Loyiha | Havola | Nimasi yaxshi | Nimasi yomon |
|---|---|---|---|
| Tashkent City Mall (Toshkent) | [tcmall.uz/en](https://tcmall.uz/en) | 3 til (EN/RU/UZ); katalog 4 kategoriyada (Shopping, F&B, Entertainment, Services); alohida "Scheme" (qavat sxemasi), parking, "qanday borish" sahifalari; Next.js da qurilgan (`/_next/` yo'llari). Katalogda ~160 do'kon, 45 ovqatlanish joyi ([voyage.uz](https://voyage.uz/guides/guide-tashkent-city-mall/)) | Bosh sahifada alohida aksiyalar bo'limi va Telegram havolasi yo'q; ma'lumotlar sahifa ochilgandan keyin yuklanadi ("Loading..."); footerda `tcmall.uz/undefined` singari buzuq havolalar. Sxema sahifasi JS siz bo'sh: interaktivligini qo'lda tekshirish kerak |
| Samarqand Darvoza (Toshkent) | [afisha.uz](https://www.afisha.uz/ru/places/samarqand-darvoza) | 6 qavat (-1…5), ~145 ijarachi. Asosiy aloqa kanali Telegram ([t.me/samarqanddarvoza](https://t.me/samarqanddarvoza)) va Instagram | Rasmiy veb-sayt topilmadi: do'konlar ro'yxati faqat afisha.uz kabi uchinchi tomon saytlarida. Bu bozorda bo'sh joy borligini ko'rsatadi |
| Mall of the Emirates (Dubay) | [malloftheemirates.com](https://malloftheemirates.com/en/find-a-store/specialty) | 433 do'kon; filtr, A–Z indeks, saralash, "Trending now"; alohida "Mall Map" sahifasi | Ro'yxat kartochkalarida qavat va xaritaga havola yo'q: do'konni topish uchun xaritaga alohida o'tish kerak (TZ esa "natija xaritaga bog'langan" deydi) |
| Westfield (Avstraliya / NZ) | [westfield.com.au](https://www.westfield.com.au/sydney/news/J7agsrF0xNdF8PAiJbEZo/in-app-map) | Xaritada do'kon, hojatxona, bankomat, lift/rampa (accessibility) topish, "DIRECTIONS" bilan yo'l ko'rsatish | Yo'l ko'rsatish faqat mobil ilovada ("must be on your mobile device"); veb-saytda faqat oddiy xarita |
| Malls.com maps | [malls.com/maps](https://www.malls.com/maps/) | 29 ta savdo markazi uchun bepul interaktiv xarita: qavat almashtirish, tanlangan do'kon boshqa qavatga o'tganda ham ajratilgan bo'lib qoladi, qo'shni do'konlar, havola/rasm sifatida ulashish | Xaritani Malls.com o'zi chizadi; markaz o'z dizayni va ma'lumotlari ustidan to'liq nazoratga ega emas |
| Indoor-map SaaS: Mappedin, MapsIndoors, Pointr, ExpoFP | [expofp.com taqqoslash](https://expofp.com/best-indoor-wayfinding-software), [mappedin.com/pricing](https://mappedin.com/pricing) | Tayyor xarita muharriri, yo'l ko'rsatish (A→B), kiosk, analitika, SDK lar. Mappedin da bepul self-serve boshlash bor | Narxlar asosan "so'rov bo'yicha" (Mappedin maydon bo'yicha, Pointr/MapsIndoors/Mapsted e'lon qilmagan). ExpoFP: DIY $149/oy, Standard $1 500 bir martalik. Vendor lock-in; ExpoFP sahifasi raqobatchi tomonidan yozilgan |

**Xulosa (fikr):** Toshkentdagi markazlarda "katalog + bosganda qavatda ajratib ko'rsatuvchi xarita +
aksiyalar + Telegram" bir joyda deyarli yo'q. Xalqaro saytlarda ham katalog va xarita ko'pincha
ajralgan. Bizning ustunligimiz aynan shu bog'lanish bo'lishi mumkin: **katalogdagi har bir natijadan
bir bosishda xaritaga**.

## 2. Qiyin qismlar va ularni hal qilish usullari

### 2.1 Interaktiv qavat xaritasi

| Usul | Qanday ishlaydi | Afzalligi | Kamchiligi |
|---|---|---|---|
| A. Rasm + "hotspot" lar | PNG/JPG reja ustiga koordinata bilan tugmalar | Eng oson | Zoomda xira; do'kon shaklini bo'yab bo'lmaydi; mobil uchun yomon |
| B. **Inline SVG + polygonlar** | Har bir xona `<path id="F2-15">`; CSS bilan rang; pan/zoom kutubxonasi | TZ aynan shuni so'raydi ("SVG полигоны, каждому помещению — store_id"); vektor, har qanday ekranda tiniq; DOM elementi bo'lgani uchun bosish, fokus, screen reader oson | Rejani SVG ga chizish qo'l mehnati (har qavat uchun bir necha soat) |
| C. GeoJSON/TopoJSON + D3 yoki MapLibre | Polygonlar koordinata sifatida, kutubxona chizadi ([misol](https://medium.com/@kamiviolet/using-d3-and-topojson-to-create-a-basic-interactive-floor-map-247eec866c8f)) | Yo'l topish (routing) va katta xaritalar uchun yaxshi | 1–2 haftalik MVP uchun ortiqcha murakkab |
| D. Tayyor SaaS (Mappedin, ExpoFP...) | Vendor muharririda chizish, iframe/SDK orqali qo'shish | Tez, yo'l ko'rsatish tayyor | Pullik / narx noma'lum, vendor lock-in, o'rganish uchun kam foyda |

**Pan / zoom kutubxonalari (npm registry, 2026-12-17):**

| Paket | Oxirgi versiya | Chiqgan sana | Litsenziya |
|---|---|---|---|
| [react-zoom-pan-pinch](https://www.npmjs.com/package/react-zoom-pan-pinch) | 4.4.0 | 2026-11-19 | MIT |
| [@panzoom/panzoom](https://www.npmjs.com/package/@panzoom/panzoom) | 4.6.2 | 2026-04-02 | MIT |
| [react-svg-pan-zoom](https://npmjs.com/package/react-svg-pan-zoom) | 3.13.1 | 2024-08-15 | MIT |
| [svg-pan-zoom](https://github.com/mkubdev/svg-pan-zoom) | 3.6.2 | 2024-10-20 | BSD-2 |

Faol yangilanayotganlari: `react-zoom-pan-pinch` va `@panzoom/panzoom`. Qolgan ikkitasi 2024 dan beri yangilanmagan.

**Reja → SVG tayyorlash:** qavat rejasi (PDF/DWG) → Inkscape yoki Figma da ustidan chizish
([Inkscape: Drawing a Floor Plan](https://wiki.inkscape.org/wiki/Drawing_a_Floor_Plan)) →
SVGOMG bilan tozalash → har bir xona path iga barqaror `id`. PDF dan avtomatik ajratish vositalari
bor (masalan, [ArcGIS Indoors](https://pro.arcgis.com/en/pro-app/3.6/help/data/indoors/extract-floor-plan-features-from-pdfs.htm)),
lekin ular pullik va MVP uchun shart emas.

**Ma'lumot modeli g'oyasi (fikr):** SVG dagi polygon **do'konga emas, xonaga (unit)** bog'lanadi:
`units(code "F2-15", floor) ← stores.unit_id`. Do'kon boshqa joyga ko'chsa, SVG o'zgarmaydi,
faqat bazada `unit_id` almashadi. Bosilganda: `getBBox()` bilan xona chegarasini olib, xaritani
shu joyga zoom qilish; TZ dagi "qizil nuqta" uchun xona markaziga marker.

**Blokerlar:** haqiqiy qavat rejalari va do'konlar ro'yxati buyurtmachida (TZ, III bo'lim).
Ular yo'q ekan, demo uchun **o'ylab topilgan** reja chiziladi (→ `OPEN_QUESTIONS.md`).

### 2.2 Telegram bot va Mini App

- Bot webhook orqali ishlaydi; [grammY](https://github.com/grammyjs/grammy) (1.48.0, 2026-11-22, MIT)
  Vercel/Next.js da webhook bilan ishlashga misollar bor ([vercel-grammy](https://www.npmjs.com/package/vercel-grammy)).
- Mini App ichidagi foydalanuvchini **serverda** tekshirish shart: `initData` dan `hash` olinadi,
  qolgan juftliklar alifbo bo'yicha `\n` bilan qo'shiladi, `HMAC_SHA256("WebAppData", bot_token)`
  kalit bilan imzo hisoblanadi va `hash` bilan solishtiriladi; eski `auth_date` rad etiladi
  ([docs.telegram-mini-apps.com](https://docs.telegram-mini-apps.com/platform/init-data),
  [core.telegram.org](https://core.telegram.org/bots/webapps)). Tayyor paket:
  `@telegram-apps/init-data-node` (2.0.10).
- Xarita bot uchun alohida qurilmaydi: Mini App sifatida saytning mobil sahifasi ochiladi (TZ 4-bo'lim).

### 2.3 Lotin + kirill qidiruv

- TZ: qidiruv o'zbek tilining lotin va kirill yozuvlarini tushunishi kerak.
- [lotin-kirill](https://cdn.jsdelivr.net/npm/lotin-kirill@1.2.0/README.md) (JS): 1995 lotin, **2026 lotin**
  va kirill o'rtasida transliteratsiya, `detect()` va `auto` rejim, ~1 100 istisno so'z. Litsenziyasini
  qo'lda tekshirish kerak (README da yozilmagan).
- **Fikr:** do'kon nomi va kalit so'zlarni saqlashda bitta "normal" lotin shaklini ham saqlab
  qo'yish (`search_text`), so'rovni ham shu shaklga o'tkazib qidirish. Shunda "Обувь"/"oyoq kiyim"
  muammosi qolmaydi, lekin rus so'zlari uchun alohida sinonimlar kerak bo'ladi.
- Diqqat: 2026 yilgi yangi lotin alifbosi paydo bo'lgan; qaysi lotinni ishlatish buyurtmachi bilan
  kelishiladi (→ `OPEN_QUESTIONS.md`).

## 3. Stack va vositalar

### 3.1 Komponentlar (faktlar)

| Vosita | Nima | Bepul limit / narx | Manba (2026-12-17) |
|---|---|---|---|
| Next.js | React framework, SSR (TZ: "SEO uchun serverda render") | Bepul, oxirgi versiya 16.5.3 | npm registry |
| Payload CMS | Next.js ichida ishlaydigan headless CMS + admin panel; rollar bo'yicha access control, draft va versiyalar | MIT, bepul; 3.97.0 (2026-12-16). DB: Postgres, MongoDB, SQLite | [admin docs](https://payloadcms.com/docs/v3/admin/overview.md), [database docs](https://payloadcms.com/docs/v3/database/overview.md) |
| Vercel Hobby | Next.js hosting | Bepul: 100 GB trafik, 1M function invocation, 4 CPU-soat, 5 000 rasm transformatsiyasi oyiga; oshsa 30 kun to'xtatiladi | [vercel.com/docs/plans/hobby](https://vercel.com/docs/plans/hobby) |
| Neon | Serverless Postgres | Bepul: loyiha uchun 1 GB, 100 CU-soat/oy, 5 daqiqa ishlatilmasa "uxlaydi" | [neon.com/docs](https://neon.com/docs/introduction/free-plan) |
| Supabase | Postgres + Auth + Storage | Bepul: 500 MB DB, 1 GB fayl, 5 GB egress, 2 loyiha; **1 hafta faolsiz bo'lsa pauza**; Pro $25/oy | [supabase.com/pricing](https://supabase.com/pricing.md) |
| Cloudflare R2 | Rasm/video saqlash (S3 mos) | Bepul: 10 GB, 1M yozish, 10M o'qish/oy, egress bepul | [developers.cloudflare.com](https://developers.cloudflare.com/r2/pricing/index.md) |
| grammY | Telegram bot framework | MIT | [github](https://github.com/grammyjs/grammy) |
| next-intl | Next.js da ko'p til | MIT, 4.17.3 | npm registry |

**Qo'lda tekshirish kerak:** Vercel Hobby ning tijorat (commercial) maqsadda ishlatish qoidasi
([fair use](https://vercel.com/docs/limits/fair-use-guidelines)). Portfolio uchun muammo emas,
lekin haqiqiy savdo markazi uchun Pro ($20/oy/o'rindiq) yoki boshqa hosting kerak bo'lishi mumkin.

### 3.2 Uch xil stack varianti

| Variant | Afzalligi | Kamchiligi | Narx (MVP) |
|---|---|---|---|
| **1. Next.js + Payload CMS + Postgres (Neon) + R2, bot ham shu ilovada (grammY webhook)**, Vercel | Bitta repo, bitta deploy. Admin panel, rollar, draft→tasdiq, versiya tarixi Payload da tayyor: TZ dagi "admin tasdiqlaydi" va "o'zgarishlar jurnali" ga yaqin. TZ tavsiyasiga mos (Next.js, PostgreSQL, obyekt saqlash) | Payload ni o'rganish kerak; admin "sehrli" bo'lib, backendning bir qismini yashiradi | $0 (bepul limitlar) |
| 2. Next.js + o'z admin paneli + Drizzle/Prisma + Supabase (DB, Auth, Storage) | Backendni (API, auth, rollar, audit) o'zingiz yozasiz: eng ko'p o'rganish | 1–2 haftaga ko'p ish; Supabase bepul loyihasi 1 hafta faolsiz qolsa pauzaga tushadi | $0 |
| 3. Alohida backend (NestJS yoki Django REST) + Next.js frontend + Postgres, VPS / Render | TZ dagi "REST API" ga eng aniq mos; katta jamoa uchun klassik | 2 ta loyiha, 2 ta deploy, ko'proq DevOps; muddatga sig'maslik xavfi | VPS ~$5/oy yoki bepul limitlar |

## 4. AI modellar / API lar

MVP da AI talab qilinmaydi (TZ da yo'q). Kelajakda mumkin bo'lgan g'oya (taklif, talab emas):
qidiruvda xato yozilgan so'rovlarni tushunish yoki ijarachi yozgan aksiya matnini tekshirish.
Hozircha tadqiq qilinmadi.

## 5. Tavsiya (fikr)

1. **Xarita: B usuli** — inline SVG + `react-zoom-pan-pinch`, polygon `unit` ga bog'langan,
   `unit` esa do'konga. TZ ga to'g'ridan-to'g'ri mos, bepul, o'rganish uchun eng foydali.
   SaaS (Mappedin/ExpoFP) faqat buyurtmachi yo'l ko'rsatish (A→B) va pul ajratsa.
2. **Stack: 1-variant** (Next.js + Payload + Neon Postgres + R2 + grammY, Vercel). Sabab: 1–2 hafta
   ichida sayt + admin + bot ni sig'dirishning eng real yo'li, va TZ dagi rollar / moderatsiya /
   versiyalar tayyor holda keladi. Agar maqsad backendni chuqurroq o'rganish bo'lsa, 2-variant
   yaxshiroq: ko'proq kod, lekin har bir qismni o'zingiz tushunasiz.
3. **MVP chegarasi:** 1 qavat to'liq + 1–2 qavat demo, 10–15 do'kon (TZ ning o'zi ham "avval
   10–15 do'kon va 1 qavatda pilot" deydi). Marketplace, to'lov, QR "Siz shu yerdasiz" — keyingi bosqich.
4. Yakuniy tanlov **Faza 3 da dasturchi** tomonidan qilinadi va `docs/decisions.md` ga yoziladi.

## Manbalar
- [tcmall.uz](https://tcmall.uz/en) — tekshirildi 2026-12-17
- [voyage.uz — Tashkent City Mall guide](https://voyage.uz/guides/guide-tashkent-city-mall/) — tekshirildi 2026-12-17
- [afisha.uz — Samarqand Darvoza](https://www.afisha.uz/ru/places/samarqand-darvoza) — tekshirildi 2026-12-17
- [Mall of the Emirates — find a store](https://malloftheemirates.com/en/find-a-store/specialty) — tekshirildi 2026-12-17
- [Westfield — in-app map](https://www.westfield.com.au/sydney/news/J7agsrF0xNdF8PAiJbEZo/in-app-map) — tekshirildi 2026-12-17
- [Malls.com — maps](https://www.malls.com/maps/) — tekshirildi 2026-12-17
- [ExpoFP — Best indoor wayfinding software (Oct 2026, vendor sahifasi)](https://expofp.com/best-indoor-wayfinding-software) — tekshirildi 2026-12-17
- [Mappedin pricing](https://mappedin.com/pricing) — tekshirildi 2026-12-17
- [D3 + TopoJSON floor map](https://medium.com/@kamiviolet/using-d3-and-topojson-to-create-a-basic-interactive-floor-map-247eec866c8f) — tekshirildi 2026-12-17
- [Inkscape wiki — Drawing a Floor Plan](https://wiki.inkscape.org/wiki/Drawing_a_Floor_Plan) — tekshirildi 2026-12-17
- [Telegram Mini Apps — init data](https://docs.telegram-mini-apps.com/platform/init-data) — tekshirildi 2026-12-17
- [Telegram — Web Apps](https://core.telegram.org/bots/webapps) — tekshirildi 2026-12-17
- [lotin-kirill README](https://cdn.jsdelivr.net/npm/lotin-kirill@1.2.0/README.md) — tekshirildi 2026-12-17
- [Payload — Admin overview](https://payloadcms.com/docs/v3/admin/overview.md), [Database](https://payloadcms.com/docs/v3/database/overview.md) — tekshirildi 2026-12-17
- [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Fair use](https://vercel.com/docs/limits/fair-use-guidelines) — tekshirildi 2026-12-17
- [Neon free plan](https://neon.com/docs/introduction/free-plan) — tekshirildi 2026-12-17
- [Supabase pricing](https://supabase.com/pricing.md) — tekshirildi 2026-12-17
- [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/index.md) — tekshirildi 2026-12-17
- npm registry (`registry.npmjs.org`): next, payload, react-zoom-pan-pinch, @panzoom/panzoom, react-svg-pan-zoom, svg-pan-zoom, grammy, next-intl, @telegram-apps/init-data-node — tekshirildi 2026-12-17
