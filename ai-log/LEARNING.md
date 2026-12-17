# Bilim bo'shliqlari jurnali (Learning log)

> AI siz so'ramagan texnik qaror qilganda yoki siz bilmagan narsa chiqqanda shu yerga yozadi.
> Bu fayl portfoliongizning eng qimmatli qismi: u nimani **o'rganganingizni** ko'rsatadi.
> `savol` buyrug'i bilan `needs review` mavzulari bo'yicha o'zingizni tekshiring.

<!-- Format:
## YYYY-MM-DD — <Mavzu> (masalan: SQLite va PostgreSQL)
- **Faza / stage:**
- **Qaror / vaziyat:** nima bo'ldi
- **Nega:** oddiy tilda tushuntirish
- **Muqobil:** nima tanlanmadi va qachon u yaxshiroq bo'lardi
- **Tekshiruv savoli:** ...
- **Holat:** needs review | understood
-->

## 2026-12-17 — Talab, taxmin (ASSUMPTION) va ochiq savol farqi
- **Faza / stage:** 1 (Brainstorm)
- **Qaror / vaziyat:** PRD da har talab yoniga manba yozildi ([V1–V3] ovozli xabar, [TZ §N]), bizning talqinlarimiz ASSUMPTION deb belgilandi, buyurtmachi hal qiladigan narsalar OPEN_QUESTIONS.md ga ketdi.
- **Nega:** Buyurtmachi "men buni so'ramaganman" desa, har bir talabning qayerdan kelganini ko'rsata olamiz. Taxmin belgilanmasa, u keyinroq "talab" bo'lib qoladi va hech kim tekshirmaydi.
- **Muqobil:** Hamma narsani bitta ro'yxatga yozish tezroq, lekin keyin qaysi biri buyurtmachiniki, qaysi biri bizniki ekanini ajratib bo'lmaydi.
- **Tekshiruv savoli:** 2-ovozli xabardagi "to'lov moslashgan bo'lishi kerak" gapini nega talab emas, ASSUMPTION deb yozdik?
- **Holat:** needs review
## 2026-12-17 — SVG xarita: polygonni do'konga emas, xonaga (unit) bog'lash
- **Faza / stage:** 2 (research)
- **Qaror / vaziyat:** Interaktiv xarita uchun inline SVG + pan/zoom kutubxonasi tavsiya qilindi. Har bir polygon `unit` (xona) ga, `unit` esa do'konga bog'lanadi.
- **Nega:** SVG vektor: har qanday ekranda tiniq, har bir xona DOM elementi, shuning uchun bosish va CSS bilan bo'yash oson. Do'kon ko'chsa SVG ni qayta chizish shart emas, faqat bazada bog'lanish o'zgaradi.
- **Muqobil:** Rasm + hotspot (oson, lekin zoomda xira); Canvas/MapLibre (yo'l ko'rsatish kerak bo'lsa); Mappedin kabi SaaS (tez, lekin pullik va vendor lock-in).
- **Tekshiruv savoli:** Do'kon 2-qavatdan 3-qavatga ko'chsa, bizning modelda nima o'zgaradi?
- **Holat:** needs review

## 2026-12-17 — Telegram Mini App initData ni serverda tekshirish
- **Faza / stage:** 2 (research)
- **Qaror / vaziyat:** Mini App ichidan kelgan foydalanuvchi ma'lumotiga faqat server HMAC imzosini tekshirgandan keyin ishoniladi.
- **Nega:** Brauzerdan kelgan har qanday ma'lumotni soxtalashtirish mumkin. Imzo bot tokeni bilan hisoblanadi, token esa faqat serverda (.env) turadi.
- **Muqobil:** Klientdagi `initDataUnsafe` ga ishonish — xavfli, ijarachi boshqa do'konni tahrirlay oladi.
- **Tekshiruv savoli:** Nega bot tokeni hech qachon `NEXT_PUBLIC_` o'zgaruvchiga qo'yilmaydi?
- **Holat:** needs review

## 2026-12-17 — Research qanday qilinadi: manba ishonchliligi
- **Faza / stage:** 2 (research)
- **Qaror / vaziyat:** Narx va limitlar faqat rasmiy hujjatdan (vendor docs, npm registry) olindi; vendor yozgan taqqoslash sahifasi (ExpoFP) ehtiyotkorlik bilan belgilandi.
- **Nega:** Narxlar har oy o'zgaradi va AI xotirasi eskirgan bo'lishi mumkin. Vendor o'z mahsulotini maqtaydi.
- **Muqobil:** Blog maqolalar — tez, lekin ko'pincha eskirgan.
- **Tekshiruv savoli:** Supabase bepul loyihasi qachon pauzaga tushadi va bu demo sayt uchun nega muhim?
## 2026-12-17 — Vertikal bosqichlar (vertical slices) va "kesish chizig'i"
- **Faza / stage:** Faza 3, `docs/STAGES.md`
- **Qaror / vaziyat:** MVP 9 bosqichga bo'lindi; har bosqich deploy qilingan, ishlaydigan versiya bilan tugaydi.
- **Nega:** qatlam bo'yicha qurilsa (avval butun baza, keyin butun API, keyin UI), oxirigacha ko'rsatadigan narsa bo'lmaydi. Vertikal bosqichda har safar foydalanuvchi bosib ko'radigan funksiya qo'shiladi va muddat tugasa ham oxirgi tag topshirsa bo'ladigan sayt.
- **Muqobil:** qatlam bo'yicha qurish — katta jamoada, API shartnomasi oldindan aniq bo'lsa qulay.
- **Tekshiruv savoli:** Nega Telegram bot bosqichi xarita bosqichidan keyin keladi?
- **Holat:** needs review

## 2026-12-17 — Nega Neon va Vercel (hosting va baza tanlovi)
- **Faza / stage:** 4 (Stage 1)
- **Qaror / vaziyat:** Next.js ilovasi Vercel Hobby da, Postgres bazasi Neon da bepul tarifda.
- **Nega:** Vercel Next.js ni yaratgan kompaniya: GitHub ga push qilsangiz o'zi build qiladi va deploy qiladi, har branch uchun alohida preview URL beradi. Neon oddiy Postgres (Payload shuni qo'llaydi) va Vercel bilan yaxshi ishlaydi: ilova serverless bo'lgani uchun baza ham serverless bo'lgani qulay.
- **Muqobil:** Supabase (1 hafta faolsiz qolsa pauzaga tushadi, bizga ortiqcha Auth/Storage kerak emas); Render/Railway/VPS (ko'proq sozlash, DevOps ishi); Cloudflare Pages (Next.js+Payload uchun kamroq sinalgan).
- **Tekshiruv savoli:** Neon bepul bazasi 5 daqiqa ishlatilmasa "uxlaydi": bu saytga qanday ta'sir qiladi?
- **Holat:** needs review
