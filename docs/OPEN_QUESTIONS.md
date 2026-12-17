# Ochiq savollar va kutilayotgan qarorlar

> Loyiha to'xtab qolmasligi uchun AI ba'zan biror narsani **taxmin qiladi**. Bu taxminlar yo'qolmasligi kerak:
> har biri shu yerga yoziladi, kim hal qilishi kerakligi bilan — **buyurtmachi** (stakeholder) yoki **dasturchi** (siz).
> Qaror qabul qilingach: holat `hal qilindi`, javob yoziladi va qaror `decisions.md` ga ko'chiriladi.
>
> Eslatma: bu o'quv topshirig'ida buyurtmachiga savol berib bo'lmaydi. Shuning uchun "buyurtmachi" savollari
> javobsiz qoladi, taxmin bilan ishlaymiz va PRD da **ASSUMPTION** deb belgilaymiz.
> Manba: `docs/brainstorm/01-buyurtmachi-materiallari.md` (2026-12-17).

| # | Savol | Kim hal qiladi | Hozircha nima taxmin qilindi | Nega muhim | Holat | Javob |
|---|---|---|---|---|---|---|
| 1 | Nechta qavat va nechta do'kon bor? | buyurtmachi | Demo: 3 qavat, ~30 do'kon | Xarita va ma'lumotlar bazasi hajmi | ochiq | |
| 2 | Qavat rejalari (DWG/PDF) va ijarachilar ro'yxati qayerda? | buyurtmachi | O'zimiz soxta SVG reja chizamiz, do'konlar soxta | Xaritasiz asosiy funksiya ishlamaydi | ochiq | |
| 3 | Logotip, brendbuk, rasmiy suratlar va dron video bormi? | buyurtmachi | Nom "Baraka", ranglar o'zimizdan, bepul stock suratlar (litsenziyasi bilan) | Premium ko'rinish shunga bog'liq | ochiq | |
| 4 | Kontent va moderatsiya uchun kim javobgar? | buyurtmachi | Bitta content-manager roli hamma narsani tasdiqlaydi | Admin panel rollari | ochiq | |
| 5 | Byudjet chegarasi va ishga tushirish sanasi? | buyurtmachi | Bepul/arzon hosting, muddat 1–2 hafta (topshiriq muddati) | Stack va hosting tanlovi | ochiq | |
| 6 | Mahsulot va narxlar MVP dami? (TZ §3 da yo'q, §5 va xabar 2 da bor, §9 da 2-bosqich) | buyurtmachi | MVP da **yo'q**: do'konda faqat "mahsulot turlari" matni. Mahsulot katalogi 2-bosqich | TZ ichida qarama-qarshilik; ish hajmini 2 baravar oshiradi | ochiq | |
| 7 | "to'lov moslashgan bo'lishi kerak" — to'lov haqidami yoki "to'liq moslashgan" (responsive)? | buyurtmachi | Responsive haqida (transkripsiya xatosi). Onlayn to'lov MVP da yo'q | Noto'g'ri tushunsak, keraksiz to'lov integratsiyasi | ochiq | |
| 8 | Do'konlar uchun bitta umumiy bot yoki har do'konga alohida bot? | buyurtmachi | Bitta bot, ijarachi uchun alohida rejim (TZ §4) | Bot arxitekturasi | ochiq | |
| 9 | Kartochkadagi Telegram havolasi: do'kon akkaunti, boti yoki kanali? | buyurtmachi | Bitta ixtiyoriy Telegram havola, do'kon o'zi tanlaydi | Kartochka maydonlari | ochiq | |
| 10 | Aksiyalar faqat do'konlarnikimi yoki savdo markazining o'zinikimi ham? | buyurtmachi | Ikkalasi: aksiya do'konga yoki butun markazga tegishli | Ma'lumotlar modeli | ochiq | |
| 11 | Do'konlar kategoriyalarining to'liq ro'yxati qanday? | buyurtmachi | Erkaklar, ayollar, bolalar kiyimi, oyoq kiyim, kosmetika, aksessuarlar, elektronika, uy-ro'zg'or, oziq-ovqat/kafe, xizmatlar | Filtr va qidiruv | ochiq | |
| 12 | Kelajakdagi onlayn sotuvda sotuvchi kim: markaz yoki do'kon? (TZ III) | buyurtmachi | Hozir hal qilish shart emas (marketplace MVP da yo'q) | 3-bosqich huquqiy modeli | ochiq | |
| 13 | 1–2 haftada TZ dagi MVP ning qaysi qismini quramiz? | **dasturchi** | — | TZ MVP jamoa uchun 8–13 hafta; bitta junior hammasini ulgurmaydi | hal qilindi (2026-12-17) | TZ MVP to'liq: barcha 8 modul (AI tavsiyasi "sayt + admin" edi; dasturchi to'liq ko'lamni tanladi). decisions.md ga yozildi |
| 14 | Kirill/lotin qidiruvi va rus tili MVP dami? | **dasturchi** | — | TZ talabi, lekin ish hajmini oshiradi | hal qilindi (2026-12-17) | Ha: interfeys o'zbek (lotin) + rus; kirill faqat qidiruvda (transliteratsiya). decisions.md |
| 15 | Haqiqiy deploy uchun domen va hosting kimniki? (TZ: hammasi buyurtmachiniki) | buyurtmachi | Demo bepul hostingda, o'z akkauntimizda | Portfolio uchun jonli URL kerak | ochiq | |
| 16 | Shaxsiy ma'lumotlar: telefon/Telegram ID qancha saqlanadi, maxfiylik siyosati kimdan? | buyurtmachi | Xaridordan hech qanday shaxsiy ma'lumot yig'ilmaydi (ro'yxatdan o'tish yo'q) | O'zbekiston qonunchiligi, TZ §7 | ochiq | |
| 17 | Saytdan asosan kim foydalanadi: xaridor yoki do'kon egasi? | **dasturchi** | — | Dizayn va bosqichlar ustuvorligi | hal qilindi (2026-12-17) | Asosiy foydalanuvchi — xaridor. decisions.md |
| 18 | Demo savdo markazi nomi? | **dasturchi** | "Baraka" | Brending, matnlar | hal qilindi (2026-12-17) | "Baraka" qoladi |
| 1 | Haqiqiy qavat rejalari (DWG/PDF), qavatlar va do'konlar soni | buyurtmachi | Demo uchun o'ylab topilgan 2–3 qavatli reja va 10–15 do'kon chiziladi | Xarita SVG si shu rejadan chiziladi | ochiq | |
| 2 | Qaysi lotin alifbosi: 1995 yoki yangi 2026 lotin? | buyurtmachi | Qidiruv uchala yozuvni (1995 lotin, 2026 lotin, kirill) bitta normal shaklga o'giradi | Qidiruv va matnlar shu alifboda yoziladi | ochiq | |
| 3 | Yo'l ko'rsatish (A→B, "Siz shu yerdasiz") MVP ga kiradimi? | buyurtmachi | Yo'q: TZ bo'yicha bu 2-bosqich (QR). MVP da faqat do'konni ajratib ko'rsatish | Kerak bo'lsa SVG o'rniga routing qila oladigan yondashuv yoki SaaS kerak | ochiq | |
| 4 | Stack: Payload CMS (1-variant) yoki o'z admin paneli (2-variant)? | dasturchi | RESEARCH.md da 1-variant tavsiya qilingan | Admin panel qancha qo'lda yozilishini belgilaydi | ochiq | |
| 5 | Haqiqiy loyiha uchun hosting budjeti (Vercel Hobby tijorat uchun mos emasligi mumkin) | buyurtmachi | Portfolio uchun bepul limitlar (Vercel Hobby, Neon, R2) | Ishga tushirishda oylik xarajat | ochiq | |
