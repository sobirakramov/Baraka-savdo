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

## 2026-12-17 — Lotin/kirill qidiruv: ikkala tomonni bir xil shaklga keltirish
- **Faza / stage:** 4 (Stage 2)
- **Qaror / vaziyat:** Do'kon saqlanganda `searchText` (nom + kategoriya nomlari uz va ru + sinonimlar) lotinga o'giriladi; qidiruv so'rovi ham shu funksiyadan o'tadi.
- **Nega:** "Обувь" va "oyoq kiyim" bir xil ma'noni bildiradi, lekin harflari boshqa. Transliteratsiya faqat harflarni tenglashtiradi, ma'noni emas, shuning uchun kategoriyaga ikki tilda nom va sinonim so'zlar (keywords) qo'shdik.
- **Muqobil:** Postgres full-text (o'zbek tili lug'ati yo'q), Algolia/Meilisearch (kichik katalog uchun ortiqcha xizmat).
- **Tekshiruv savoli:** Nega "oyoq kiyim" so'rovi "Обувь" kategoriyasini topadi, faqat transliteratsiya bilan bo'lmaydimi?
- **Holat:** needs review

## 2026-12-17 — Migration va "push" farqi (Payload/Drizzle)
- **Faza / stage:** 4 (Stage 2)
- **Qaror / vaziyat:** Bazani avtomatik "push" o'rniga migration fayllar (`src/migrations`) bilan o'zgartirdik.
- **Nega:** Migration git da saqlanadi, har muhitda (lokal, Neon) bir xil tartibda ishlaydi va orqaga qaytarsa bo'ladi. Auto-push esa savol beradi va bu yerda jim qotib qoldi.
- **Muqobil:** `push: true` — prototip uchun tez, production uchun xavfli.
- **Tekshiruv savoli:** Maydon qo'shsak, bazaga yetib borishi uchun qaysi ikki buyruq kerak?
- **Holat:** needs review


## 2026-12-17 — Xarita: SVG `id` = baza kodi, va "bosish" bilan "surish"ni ajratish
- **Faza / stage:** 4 (Stage 3)
- **Qaror / vaziyat:** Har xona SVG da `<rect id="F1-03" class="unit">`, bazada esa `units.code = "F1-03"`. Test ikkalasi mos kelishini tekshiradi. Xaritani barmoq bilan surganda tasodifan xona tanlanmasligi uchun bosish joyi pointer-down joyidan 6px dan ko'p farq qilsa, bosish hisoblanmaydi.
- **Nega:** `id` yagona "kalit": noto'g'ri yoki takror id bo'lsa, odam boshqa do'konni ko'radi. Telefonda surish va bosish bir xil barmoq harakati, shuning uchun ularni ajratish kerak.
- **Muqobil:** Xonani koordinata bilan bazada saqlash (SVG o'zgarsa buziladi); har xonaga alohida onClick (React da 30 ta handler, "delegation" esa bitta).
- **Tekshiruv savoli:** Do'kon F1-03 dan F2-05 ga ko'chsa, nimani o'zgartiramiz: SVG ni yoki bazani?
- **Holat:** needs review

## 2026-12-17 — Muddati tugagan aksiya: so'rov ichida tekshirish, cron emas
- **Faza / stage:** 4 (Build)
- **Qaror / vaziyat:** Aksiyalar `startsAt <= hozir < endsAt` sharti bilan bazadan olinadi. Muddati o'tgan aksiya o'zi ko'rinmaydi, hech kim "o'chirmaydi".
- **Nega:** "Faol" belgisini qo'lda yoki cron bilan o'zgartirsak, cron kechiksa eskirgan aksiya ko'rinib qoladi. Vaqt sharti har so'rovda hisoblansa, xato bo'lishi mumkin emas. Aksiya bazada qoladi (keyin statistika uchun kerak).
- **Muqobil:** Cron + status maydoni (ortiqcha qism, kechikishi mumkin); eskisini o'chirish (tarix yo'qoladi).
- **Tekshiruv savoli:** Aksiya `endsAt` aynan hozirgi soniyada tugasa, u ko'rinadimi? Nega?
- **Holat:** needs review

## 2026-12-17 — Nega Neon va Vercel (hosting va baza tanlovi)
- **Faza / stage:** 4 (Stage 1)
- **Qaror / vaziyat:** Next.js ilovasi Vercel Hobby da, Postgres bazasi Neon da bepul tarifda.
- **Nega:** Vercel Next.js ni yaratgan kompaniya: GitHub ga push qilsangiz o'zi build qiladi va deploy qiladi, har branch uchun alohida preview URL beradi. Neon oddiy Postgres (Payload shuni qo'llaydi) va Vercel bilan yaxshi ishlaydi: ilova serverless bo'lgani uchun baza ham serverless bo'lgani qulay.
- **Muqobil:** Supabase (1 hafta faolsiz qolsa pauzaga tushadi, bizga ortiqcha Auth/Storage kerak emas); Render/Railway/VPS (ko'proq sozlash, DevOps ishi); Cloudflare Pages (Next.js+Payload uchun kamroq sinalgan).
- **Tekshiruv savoli:** Neon bepul bazasi 5 daqiqa ishlatilmasa "uxlaydi": bu saytga qanday ta'sir qiladi?
- **Holat:** needs review
