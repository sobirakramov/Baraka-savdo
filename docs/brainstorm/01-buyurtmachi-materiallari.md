# 01 — Buyurtmachi materiallarini tahlil qilish

- **Sana:** 2026-12-17 · **Faza:** 1 (Brainstorm)
- **Manbalar:** `projects/mall-portal/inputs/transcripts/01–03` (ovozli xabarlar), `projects/mall-portal/inputs/tz/TZ_UZ_RU.md` (TZ v1.0, 23.11.2026)
- **Loyiha uchun o'ylab topilgan nom:** "Baraka" savdo markazi (Toshkent). Haqiqiy nom materiallarda yashirilgan.

## 1. Buyurtmachi nima istaydi (sodda tilda)

Savdo markazi o'zining **zamonaviy, chiroyli va qulay saytini** xohlaydi. Sayt uch ishni qilishi kerak:

1. **Odam kerakli do'konni tez topsin.** Masalan "menga oyoq kiyim kerak" deb kategoriya bosadi,
   do'konlar ro'yxati chiqadi, bittasini bossa **qavat xaritasida qizil nuqta** bilan joyi ko'rinadi.
2. **Savdo markazini "ko'rsatib qo'ysin".** Haqiqiy suratlar, dron videosi (kechasi chiroqlar yonib turgan),
   minimalistik, premium dizayn. Kirgan odamda "bu jiddiy joy" degan taassurot qolsin.
3. **Do'konlar va markaz o'zi ma'lumot qo'yib tursin.** Aksiyalar/chegirmalar bo'limi, do'kon telefoni va
   Telegram'iga to'g'ridan-to'g'ri o'tish, do'kon egasi o'z mahsulot va narxini bot orqali yangilashi.

Hammasi **telefon, planshet va kompyuterda** yaxshi ishlashi kerak. Kelajakda **marketplace**
(saytdan mahsulot tanlab xarid qilish) qo'shish mumkin bo'lsin.

TZ buni rasmiylashtiradi va ancha kengaytiradi: Telegram bot, admin panel (rollar, moderatsiya, audit jurnali),
analitika, ikki til (o'zbek lotin+kirill, rus), xavfsizlik (2FA, rate limit), Lighthouse ≥80, 3 bosqichli reja.

## 2. Ovozli xabarlar vs TZ: nima qayerdan keldi

| Talab | Ovozli xabar | TZ |
|---|---|---|
| Interaktiv qavat xaritasi, do'konni qizil nuqta bilan ko'rsatish | ✔ (1) | ✔ SVG zonalar, masshtab |
| Kategoriyalar: erkak/ayol/bolalar kiyimi, oyoq kiyim, kosmetika | ✔ (1) | ✔ |
| Do'kon kartochkasi: qisqa ma'lumot, nima sotadi, telefon, Telegram | ✔ (1, 2) | ✔ + ish vaqti, foto |
| Aksiyalar bo'limi | ✔ (2) | ✔ + muddati tugasa avtomatik o'chadi |
| Qidiruv, barcha qurilmalarda ishlash | ✔ (2) | ✔ + lotin/kirill qidiruv |
| Haqiqiy suratlar, dron video | ✔ (2) | ✔ |
| Minimalistik, premium, chalg'itmaydigan dizayn | ✔ (3) | ✔ |
| Do'kon o'z mahsulot/narxini bot orqali qo'yadi | ✔ (2) | ✔ lekin **admin tasdig'idan keyin** |
| Marketplace | ✔ "kelajakda" (1) | ✗ MVP da emas, 3-bosqich |
| Telegram bot (xaridor uchun menyu) | qisman (do'kon boti/kanali) | ✔ MVP |
| Admin panel, rollar, audit, 2FA | ✗ | ✔ MVP |
| Analitika (qidiruv, kliklar, hisobot) | ✗ | ✔ MVP |
| Ikki til (uz + ru) | ✗ | ✔ |
| QR "Siz shu yerdasiz", tadbirlar, to'lov (Click/Payme) | ✗ | 2–3-bosqich |

Xulosa: ovozli xabarlar — **xodimning g'oyasi** (vizual va xaridor tomoni), TZ — **rahbariyatning rasmiy talabi**
(boshqaruv, xavfsizlik, o'lchash). TZ ovozli xabarlarni qamrab oladi va ustiga ko'p narsa qo'shadi.

## 3. Noaniq va qarama-qarshi joylar

1. **"to'lov moslashgan bo'lishi kerak"** (xabar 2). Kontekstda gap telefon/planshet/kompyuter haqida.
   Ehtimol avtomatik transkripsiya "**to'liq** moslashgan" (responsive) so'zini noto'g'ri eshitgan.
   → ASSUMPTION: bu to'lov emas, moslashuvchan dizayn haqida. To'lov MVP da yo'q (TZ ham shuni aytadi).
2. **Marketplace.** Xabar 1 "qilsak ham bo'ladi" deydi, TZ esa "MVP da to'liq marketplace shart emas,
   iqtisodi tasdiqlanmagan" deydi. → MVP da yo'q, lekin ma'lumotlar modeli keyin qo'shishga xalaqit bermasin.
3. **Mahsulotlar va narxlar MVP dami?** Xabar 2 va TZ §5 (ijarachi kabineti: narx, mavjudlik maydonlari)
   ha deydi; TZ §3 MVP jadvalida mahsulot katalogi yo'q, TZ §9 da "tovar katalogi" 2-bosqichda.
   Bu TZ ichidagi qarama-qarshilik → OPEN_QUESTIONS #6.
4. **Do'kon boti — bitta umumiy botmi yoki har do'konga alohida?** Xabar 2: "do'konlar uchun alohida telegram bot".
   TZ: bitta bot, ijarachi uchun alohida avtorizatsiyalangan rejim. → ASSUMPTION: bitta bot, rollar bilan.
5. **"Telegram'ga o'tish"** — do'konning shaxsiy akkaunti, boti yoki kanali? Xabar 2 uchchalasini aytadi.
   → ASSUMPTION: do'kon kartochkasida bitta Telegram havolasi (do'kon o'zi qaysisini qo'yishini tanlaydi).
6. **Aksiyalar kimniki?** Xabar 2: savdo markazining o'z aksiyalari ham, do'konlarniki ham. TZ: "har bir taklif
   qaysi do'konga tegishli". → ASSUMPTION: aksiya do'konga yoki butun markazga tegishli bo'lishi mumkin.
7. **"urovenimizni ko'rsatib turish"**, **"xalqaro standart"** — o'lchab bo'lmaydigan istak.
   TZ uni Lighthouse ≥80, 360 px dan mobil, accessibility bilan aniqlashtiradi. Biz shuni mezon qilamiz.
8. **"turetskiy"** (xabar 1) — do'kon kartochkasida "mahsulot kelib chiqishi" (masalan, Turkiya) ko'rsatilishi
   mumkin. → ASSUMPTION: kartochkada ixtiyoriy "brend/ishlab chiqarilgan mamlakat" maydoni.
9. **Ko'lam vs muddat.** TZ 8–13 haftalik jamoa ishi (sayt + bot + admin + analitika). O'quv topshirig'i
   muddati 1–2 hafta, bitta junior. → MVP ni kesish kerak: bu **dasturchi** qarori (OPEN_QUESTIONS #13).
10. **Haqiqiy ma'lumot yo'q:** qavatlar soni, do'konlar ro'yxati, qavat rejalari, logotip, suratlar berilmagan.
   → Demo (soxta) ma'lumot: 3 qavat, ~30 do'kon, o'zimiz chizgan SVG reja. Hujjatlarda aniq aytiladi.

## 4. G'oyalar (hali qaror emas)

- Xarita sahifasida qidiruv natijasi bosilganda: qavat avtomatik almashadi, do'kon zonasi rang bilan
  yonadi, kichik kartochka chiqadi. Bu loyihaning "wow" qismi va eng qiyin qismi.
- Do'kon kartochkasi URL bilan ochiladi (`/stores/<slug>`): bot va QR ham shu havolaga olib boradi.
- Pilot (TZ §12): 1 qavat, 10–15 do'kon. Bu bizning demo ko'lamimizga ham mos.

## 5. Ochiq savollar
Hammasi `../OPEN_QUESTIONS.md` da.
