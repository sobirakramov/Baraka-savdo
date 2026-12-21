# Handoff — Stage 4 (bosh sahifa va aksiyalar, 0.4.0)

> Yangi sessiya shu faylni birinchi o'qisin. Hech narsa o'chirilmaydi. Commit/push faqat Sobir ruxsati bilan. Versiya tegi hali qo'yilmagan.

**Branch:** `claude/stage-4-promos` (`claude/stage-3-map` dan). **Holat:** kod tayyor, lokal tekshirilgan, COMMIT QILINMAGAN.

## Bajarildi
- `src/collections/Promotions.ts` (do'kon, sarlavha, shart, rasm, `startsAt`, `endsAt`, promokod; `endsAt > startsAt` tekshiruvi) va `src/globals/SiteSettings.ts` (ish vaqti, manzil, telefon, Instagram/Telegram/Facebook, xarita havolasi, banner massivi, ixtiyoriy video havola).
- Migration `20261217_163005_stage4_promos` faqat yangi jadval qo'shadi (DROP faqat `down` da, shu bosqich jadvallari uchun). Build `payload migrate` ni o'zi ishga tushiradi.
- `src/lib/promos.ts`: `isPromoActive`, `activePromoWhere`, `safeUrl`. `src/lib/data.ts`: `getActivePromotions` (sana sharti so'rov ichida, depth 3), `getSiteSettings`.
- Sahifalar: bosh sahifa (banner, qidiruv, kategoriya chiplari, faol aksiyalar, manzil/soat/telefon/ijtimoiy, xarita tugmalari), `/promotions`, do'kon kartochkasida "Do'kon aksiyalari". Sarlavha menyusiga "Aksiyalar". uz va ru matnlar.
- Seed: sozlamalar (faqat bo'sh bo'lsa), 4 faol + 1 tugagan + 1 hali boshlanmagan demo aksiya; faqat qo'shadi, o'chirmaydi.
- Tekshirildi: 24 test o'tdi (9 yangi), `tsc` toza, `next build` o'tdi. Jonli: aksiyaning `ends_at` ni o'tmishga qo'yganda ro'yxat 4→3, qaytarganda 4. Tugagan va kelajak aksiya hech qachon ko'rinmadi. Playwright 360px: gorizontal scroll yo'q (qidiruv tugmasi 22px chiqib ketgani tuzatildi), qidiruv `/stores?q=oyoq` ga olib boradi, console xato yo'q. Lighthouse mobil (lokal prod, `/uz`): Performance 99, Accessibility 96, Best practices 96, SEO 80; FCP/LCP 0.9s, CLS 0.

## Eslatmalar
- Lokal DB: `pg_ctlcluster 16 main start`; foydalanuvchi/baza `baraka`, `web/.env` gitignored (sessiyada qaytadan yaratildi: DATABASE_URL + PAYLOAD_SECRET).
- Sana vaqt zonasi: tugash sanasi `Asia/Tashkent` da ko'rsatiladi.
- Neon ga: `npx payload migrate` (yoki Vercel build), so'ng `npm run seed`.
- `next dev/build` `web/AGENTS.md` ni o'zi yaratadi (untracked); commit qilinmaydi. `web/tsconfig.tsbuildinfo` build'da o'zgaradi (tracked): commit oldidan `git checkout web/tsconfig.tsbuildinfo`.
- SEO 80: bosh sahifada meta description yo'q; keyin qo'shish mumkin (kichik yaxshilash).
- Banner/aksiya rasmlari hozir lokal diskda (R2 hali ulanmagan, Stage 2 qoldig'i).

## Qolgan
1. Admin orqali haqiqiy banner, manzil, telefon, xarita havolasini kiritish.
2. Telefonda haqiqiy qurilmada qo'lda tekshirish.
3. Commit → tag `v0.3.0` va `v0.4.0` (Sobir ruxsati bilan), so'ng Stage 1 deploy (Vercel + Neon) va R2.
