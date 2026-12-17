# PRD — Product Requirements Document

> Faza 1 da birinchi versiya (nima va nega), Faza 3 da batafsil versiya.
> Stakeholder hal qilishi kerak bo'lgan savollar → `OPEN_QUESTIONS.md`. Taxminlar **ASSUMPTION** deb belgilanadi.

- **Versiya:** 0.1 · **Sana:** 2026-12-17 · **Holat:** draft (Faza 1)
- **Loyiha:** "Baraka" savdo markazi onlayn portali (nom o'ylab topilgan, haqiqiy nom yashirilgan; dasturchi tasdiqladi 2026-12-17)
- **Manbalar:** 3 ta ovozli xabar (`projects/mall-portal/inputs/transcripts/`), TZ v1.0 (`.../tz/TZ_UZ_RU.md`),
  tahlil: `docs/brainstorm/01-buyurtmachi-materiallari.md`

Belgilar: **[V1–V3]** — ovozli xabar raqami, **[TZ §N]** — TZ bo'limi, **ASSUMPTION** — bizning taxmin.

## 1. Muammo

Savdo markazida yuzlab do'kon bor, lekin xaridor kerakli do'konni (masalan, bolalar oyoq kiyimi) qaysi qavatda
ekanini oldindan bilmaydi: binoda adashadi yoki umuman kelmaydi [V1]. Aksiyalar va chegirmalar haqida bilish
uchun yagona joy yo'q [V2]. Savdo markazining onlayn "yuzi" yo'q, shuning uchun uning darajasi va
atmosferasi internetda ko'rinmaydi [V1, V2]. Ijarachilar o'z ma'lumotini (narx, aksiya, aloqa) yangilay
oladigan qulay vosita yo'q [V2, TZ §5]. Ma'muriyat sayt qanchalik foydali ekanini o'lchay olmaydi [TZ §3].

## 2. Maqsad va muvaffaqiyat mezonlari

**Maqsad:** xaridorni tez kerakli do'konga yo'naltirish, aksiyalardan xabardor qilish, savdo markazini
premium ko'rinishda ko'rsatish va ijarachilarga o'z kontentini boshqarish imkonini berish [TZ §1].

| Mezon | Maqsadli qiymat | Manba |
|---|---|---|
| Asosiy ma'lumot (do'kon, ish vaqti, manzil, aksiya) bosh sahifadan | 2–3 bosishda | TZ §3 |
| Do'konni qidirib, xaritada ko'rish | 3 bosishdan oshmaydi | ASSUMPTION (V1 dagi "bitta bosganda" dan) |
| Xaritada noto'g'ri do'kon ko'rsatilishi | 0 | TZ §8 |
| Mobil Lighthouse Performance | ≥ 80 | TZ §8 |
| Eng kichik ekran | 360 px | TZ §8 |
| Muddati o'tgan aksiya ko'rinishi | 0 | TZ §3 |
| Funnel: qidiruv → kartochka → aloqa bosish | o'lchanadi (maqsad qiymati yo'q) | TZ §10 |

Eslatma (TZ §10): sayt ko'rishlari savdo markaziga haqiqiy tashrif emas, ularni tenglashtirmaymiz.

## 3. Foydalanuvchilar (personas)

**Asosiy foydalanuvchi — xaridor** (dasturchi qarori, 2026-12-17). Dizayn va bosqichlar ustuvorligi xaridor tajribasidan boshlanadi; ijarachi va admin vositalari undan keyin.


| Rol | Kim | Asosiy ehtiyoj |
|---|---|---|
| Xaridor (tashrif buyuruvchi) | Toshkentlik, asosan telefondan, ko'pincha mobil internet orqali | Kerakli do'konni tez topish, qavatini ko'rish, aksiyalarni bilish, do'kon bilan bog'lanish. Ro'yxatdan o'tmasdan [TZ §10] |
| Ijarachi (do'kon egasi/sotuvchi) | Do'konni ijaraga olgan tadbirkor, Telegram'ni yaxshi biladi | O'z do'koni ma'lumoti, narx va aksiyalarini o'zi yangilash [V2] |
| Kontent-menejer / marketing | Savdo markazi xodimi | Do'konlar, aksiyalar, bannerlarni boshqarish, ijarachi o'zgarishlarini tasdiqlash [TZ §5] |
| Superadmin | Savdo markazi IT mas'uli | Foydalanuvchilar va rollar, xavfsizlik [TZ §5] |
| Analitik / rahbariyat | Direktor, marketing rahbari | Haftalik/oylik hisobotlar: qidiruvlar, kliklar [TZ §3, RU §8] |

## 4. Asosiy foydalanish ssenariylari (user stories)

- Men **xaridor** sifatida "Oyoq kiyim" kategoriyasini bosib, shu yo'nalishdagi do'konlar ro'yxatini ko'rmoqchiman, chunki aniq do'kon nomini bilmayman [V1].
- Men **xaridor** sifatida do'konni bossam, xaritada qaysi qavatda va qayerda ekanini **rangli belgi** bilan ko'rmoqchiman, chunki binoda adashmasdan borishni xohlayman [V1].
- Men **xaridor** sifatida do'kon nomini lotin yoki kirill yozuvida qidirsam ham topilishini xohlayman, chunki har xil yozaman [TZ §6].
- Men **xaridor** sifatida do'kon kartochkasidan telefon yoki Telegram'ga bir bosishda o'tmoqchiman, chunki mahsulot borligini oldindan so'ramoqchiman [V2].
- Men **xaridor** sifatida hozir amaldagi aksiyalarni bir joyda ko'rmoqchiman, chunki chegirma bo'lsa kelaman [V2].
- Men **xaridor** sifatida telefonimda sayt tez va chiroyli ochilishini xohlayman [V2, V3].
- Men **ijarachi** sifatida do'konim ma'lumoti va aksiyani o'zim (bot yoki kabinet orqali) yangilamoqchiman, chunki har safar ma'muriyatga yozib o'tirmayman [V2, TZ §5].
- Men **kontent-menejer** sifatida ijarachi o'zgarishini nashrdan oldin tasdiqlamoqchiman, chunki saytda noto'g'ri ma'lumot chiqmasligi kerak [TZ §5].
- Men **rahbar** sifatida nechta odam qaysi do'konni qidirgani va aloqa tugmasini bosganini ko'rmoqchiman, chunki sayt foydasini bilishim kerak [TZ §10].

## 5. Funksional talablar

Muhimlik **TZ bo'yicha** berilgan. 2026-12-17 da dasturchi qarori: demo **TZ MVP ni to'liq** qamraydi
(OPEN_QUESTIONS #13, `decisions.md`). Shuning uchun barcha TZ "Must" talablari MVP da. Ustun MVP holatini ko'rsatadi.

| ID | Talab | Manba | Muhimlik (TZ) | MVP ga kiradimi |
|---|---|---|---|---|
| F1 | Bosh sahifa: banner/video, ish vaqti, manzil, aloqa, qidiruv, joriy aksiyalar | V2, TZ §3 | Must | Ha |
| F2 | Do'konlar katalogi: nom, kategoriya, qavat, kalit so'z bo'yicha qidiruv va filtr | V1, TZ §3 | Must | Ha |
| F3 | Interaktiv xarita: qavat tanlash, SVG zonalar, tanlangan do'konni rang bilan yoritish, masshtab, mobilda bosiladi | V1, TZ §3 | Must | Ha |
| F4 | Har katalog natijasi xaritaga bog'langan ("Xaritada ko'rish") | TZ §3 | Must | Ha |
| F5 | Do'kon kartochkasi: nom, logo/foto, tavsif, mahsulot turlari, qavat, ish vaqti, telefon, Telegram | V1, V2, TZ §3 | Must | Ha |
| F6 | Aksiyalar bo'limi: sarlavha, shart, muddat, banner, do'kon (yoki butun markaz); muddati o'tsa avtomatik yashiriladi | V2, TZ §3 | Must | Ha |
| F7 | Ikki til: o'zbek (lotin) va rus, interfeysda almashtirish | TZ §6 | Must | Ha (dasturchi qarori 2026-12-17: kirill interfeysi yo'q, faqat kirill qidiruvi) |
| F8 | Qidiruv o'zbek lotin va kirill yozuvini bir xil topadi | TZ §6 | Must | Ha |
| F9 | Admin panel: do'konlar, qavatlar, aksiyalar, kontentni CRUD | TZ §3 | Must | Ha |
| F10 | Rollar: superadmin, kontent-menejer, ijarachi, analitik; ijarachi faqat o'z do'konini o'zgartiradi | TZ §5 | Must | Ha (4 rol) |
| F11 | Moderatsiya: ijarachi o'zgarishi admin tasdig'idan keyin chiqadi | TZ §4, §5 | Must | Ha |
| F12 | Audit jurnali: kim, qachon, nimani o'zgartirdi | TZ §3, §5 | Must | Ha |
| F13 | Telegram bot: til, do'kon/kategoriya qidirish, aksiyalar, manzil, aloqa, "Xaritada ko'rish" tugmasi; sayt bilan bitta baza | TZ §3, §4 | Must | Ha |
| F14 | Ijarachi bot orqali ma'lumot/aksiya qo'shadi | V2, TZ §4 | Must | Ha |
| F15 | Analitika: tashriflar, qidiruvlar, kartochka ko'rishlari, aloqa kliklari; kun/hafta/oy hisobot | TZ §3 | Must | Ha |
| F16 | CSV/Excel orqali do'konlarni import qilish | TZ §8 | Should | Ha (TZ qabul sinovida bor) |
| F17 | Admin uchun 2FA | TZ §7 | Must | Ha |
| F18 | Fotogalereya va dron video | V2, TZ §2 | Should | Ha (stock material bilan) |
| F19 | Do'kon kartochkasida ixtiyoriy "brend / ishlab chiqarilgan mamlakat" (masalan, Turkiya) | V1 ("turetskiy") | Could | ASSUMPTION, ixtiyoriy maydon |
| F20 | Mahsulotlar va narxlar ro'yxati | V2, TZ §5 | ? (TZ ichida qarama-qarshi, OPEN_QUESTIONS #6) | Yo'q (ASSUMPTION: 2-bosqich) |

## 6. Nofunksional talablar

- **Qurilmalar:** mobile-first, 360 px dan; telefon, planshet, kompyuter; asosiy brauzerlar [V2, TZ §8].
- **Tezlik:** mobil Lighthouse Performance ≥ 80; rasmlarni siqish, lazy loading — mobil internet sekin bo'lishi mumkin [TZ §6, §8].
- **Dizayn:** zamonaviy, minimalistik, premium; ko'zni chalg'itmaydigan; haqiqiy suratlar [V3].
- **Tillar:** o'zbek (lotin; kirill qidiruvda), rus [TZ §6].
- **SEO:** server tomonda render, sitemap, meta teglar, structured data [TZ §6].
- **Accessibility:** klaviatura va ekran o'qigich uchun asosiy qulayliklar [TZ §8].
- **Xavfsizlik:** HTTPS, rolga asoslangan kirish, input validatsiya, API rate limit, audit; adminlar uchun 2FA [TZ §7].
- **Shaxsiy ma'lumotlar:** xaridordan ro'yxatdan o'tish talab qilinmaydi; shaxsiy ma'lumot faqat zarur bo'lsa va rozilik bilan [TZ §7, RU §10].
- **Ishonchlilik:** oyiga ≥ 99,5% mavjudlik, kunlik backup [TZ §7, §8] — demo uchun maqsad emas, ASSUMPTION.

## 7. Doiradan tashqari (Out of scope)

Bu versiyada QILINMAYDI:
- To'liq marketplace: savat, buyurtma, bron, yetkazib berish [V1 "kelajakda", TZ §9].
- Onlayn to'lov (Click/Payme) [TZ §9; V2 dagi "to'lov" — ASSUMPTION: transkripsiya xatosi, OPEN_QUESTIONS #7].
- QR "Siz shu yerdasiz" navigatsiyasi, tadbirlar taqvimi, loyalty, CRM/POS integratsiyasi [TZ §9, 2–3-bosqich].
- Telegram Mini App (2-bosqich) [TZ §9].
- Mahsulot katalogi (ASSUMPTION, OPEN_QUESTIONS #6).
- Xaridor akkaunti / ro'yxatdan o'tish.
- Haqiqiy savdo markazi ma'lumotlari: barcha do'konlar, rejalar, suratlar **demo** (soxta) bo'ladi.

## 8. Ekranlar / sahifalar ro'yxati

| Sahifa | Asosiy elementlar |
|---|---|
| Bosh sahifa | Hero (dron video yoki surat), qidiruv maydoni, kategoriyalar, joriy aksiyalar, ish vaqti, manzil, aloqa |
| Do'konlar katalogi | Qidiruv, filtr (kategoriya, qavat), do'kon kartalari ro'yxati, "Xaritada ko'rish" |
| Xarita | Qavat tanlagich, SVG reja, tanlangan do'kon yoritilgan, masshtab, kichik do'kon popup |
| Do'kon kartochkasi | Foto, tavsif, mahsulot turlari, qavat va kichik xarita, ish vaqti, telefon, Telegram |
| Aksiyalar | Faol aksiyalar ro'yxati, filtr (do'kon/markaz), aksiya sahifasi |
| Biz haqimizda / Aloqa | Galereya, manzil, xarita (Google/Yandex havola), ish vaqti |
| Admin: kirish | Login |
| Admin: boshqaruv | Do'konlar, qavatlar, kategoriyalar, aksiyalar, foydalanuvchilar, (moderatsiya, audit, analitika — vaqt qolsa) |

## 9. Texnik yo'nalish (Faza 3 da to'ldiriladi)

TZ Next.js/React, PostgreSQL, SVG poligonlar, Telegram Bot API (webhook) ni **taklif** qiladi [TZ §6].
Bu buyruq emas: Faza 2 (Research) da tekshirildi. 2026-12-17 da dasturchi tanlovi: **Next.js + Payload CMS**
(bepul variantlar). Batafsil: `RESEARCH.md`, `ARCHITECTURE.md`, `decisions.md`.

## 10. Xavf va taxminlar

**Asosiy taxminlar (ASSUMPTION):**
- A1. "Baraka" — o'ylab topilgan nom (dasturchi tasdiqladi); demo: 3 qavat, ~30 do'kon, o'zimiz chizgan SVG reja.
- A2. V2 dagi "to'lov moslashgan" = "to'liq moslashgan" (responsive); onlayn to'lov yo'q.
- A3. Mahsulot va narxlar MVP da yo'q; kartochkada faqat "mahsulot turlari" matni.
- A4. Bitta Telegram bot, ijarachi uchun alohida rejim (har do'konga alohida bot emas).
- A5. Aksiya do'konga yoki butun savdo markaziga tegishli bo'lishi mumkin.
- A6. ~~ASSUMPTION~~ → dasturchi qarori 2026-12-17: interfeys o'zbek lotin + rus; kirill faqat qidiruvda.
- A7. ~~Demo ko'lam: sayt + admin panel~~ → hal qilindi 2026-12-17: dasturchi TZ MVP ni to'liq tanladi (OPEN_QUESTIONS #13).

**Xavflar:**
- R1. Ko'lam juda katta: TZ MVP jamoa uchun 8–13 hafta, bizda 1–2 hafta va bitta dasturchi; dasturchi to'liq MVP ni tanladi → Faza 3 da bosqichlarni (STAGES.md) shunday tartiblash kerakki, har bosqich oxirida ishlaydigan versiya bo'lsin (avval sayt + xarita, keyin admin, bot, analitika). Muddat o'tsa ham oxirgi tayyor bosqich ko'rsatiladi.
- R2. Interaktiv xarita eng qiyin qism (SVG, mobil masshtab, qavat almashish) → Faza 2 da alohida research.
- R3. Haqiqiy kontent yo'q → premium ko'rinish stock surat sifatiga bog'liq; litsenziyani tekshirish kerak.
- R4. Ijarachi kontenti eskirishi (TZ §12) → mas'ul shaxs kerak (OPEN_QUESTIONS #4).
- R5. Transkripsiya xatolari → noto'g'ri talqin; har talqin shu yerda ASSUMPTION sifatida yozilgan.
