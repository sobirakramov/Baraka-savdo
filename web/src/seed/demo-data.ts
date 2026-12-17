// Demo data for the fictional mall "Baraka". All names, phones and hours are made up.
export const floors = [
  { level: 1, name: { uz: '1-qavat', ru: '1 этаж' } },
  { level: 2, name: { uz: '2-qavat', ru: '2 этаж' } },
  { level: 3, name: { uz: '3-qavat', ru: '3 этаж' } },
]

export const categories = [
  { slug: 'erkaklar-kiyimi', name: { uz: 'Erkaklar kiyimi', ru: 'Мужская одежда' }, keywords: { uz: 'kostyum ko\'ylak shim', ru: 'костюм рубашка брюки' } },
  { slug: 'ayollar-kiyimi', name: { uz: 'Ayollar kiyimi', ru: 'Женская одежда' }, keywords: { uz: "ko'ylak yubka", ru: 'платье юбка' } },
  { slug: 'bolalar-kiyimi', name: { uz: 'Bolalar kiyimi', ru: 'Детская одежда' }, keywords: { uz: 'bolalar bola', ru: 'дети ребенок' } },
  { slug: 'oyoq-kiyim', name: { uz: 'Oyoq kiyim', ru: 'Обувь' }, keywords: { uz: 'poyabzal tufli krossovka', ru: 'туфли кроссовки' } },
  { slug: 'kosmetika', name: { uz: 'Kosmetika', ru: 'Косметика' }, keywords: { uz: 'parfyum upa pardoz', ru: 'парфюм помада' } },
  { slug: 'elektronika', name: { uz: 'Elektronika', ru: 'Электроника' }, keywords: { uz: 'telefon noutbuk', ru: 'телефон ноутбук' } },
  { slug: 'sport', name: { uz: 'Sport tovarlari', ru: 'Спорттовары' }, keywords: { uz: 'sport kiyim', ru: 'спорт' } },
  { slug: 'aksessuarlar', name: { uz: 'Aksessuarlar', ru: 'Аксессуары' }, keywords: { uz: 'sumka soat zargarlik', ru: 'сумка часы украшения' } },
  { slug: 'uy-buyumlari', name: { uz: "Uy-ro'zg'or", ru: 'Товары для дома' }, keywords: { uz: 'idish tekstil', ru: 'посуда текстиль' } },
  { slug: 'kafe', name: { uz: 'Kafe va restoranlar', ru: 'Кафе и рестораны' }, keywords: { uz: 'ovqat qahva', ru: 'еда кофе' } },
]

type S = { name: string; category: string; floor: number; desc: { uz: string; ru: string } }
const d = (uz: string, ru: string) => ({ uz, ru })

export const stores: S[] = [
  { name: 'Mardona', category: 'erkaklar-kiyimi', floor: 1, desc: d("Klassik va kundalik erkaklar kiyimi.", 'Классическая и повседневная мужская одежда.') },
  { name: 'Gentleman', category: 'erkaklar-kiyimi', floor: 2, desc: d("Kostyum va ko'ylaklar.", 'Костюмы и рубашки.') },
  { name: 'Nafis', category: 'ayollar-kiyimi', floor: 1, desc: d("Ayollar uchun zamonaviy liboslar.", 'Современные платья для женщин.') },
  { name: 'Malika', category: 'ayollar-kiyimi', floor: 2, desc: d("Milliy va zamonaviy liboslar.", 'Национальная и современная одежда.') },
  { name: 'Lola Moda', category: 'ayollar-kiyimi', floor: 2, desc: d("Bayram kiyimlari.", 'Праздничная одежда.') },
  { name: 'Bolajon', category: 'bolalar-kiyimi', floor: 2, desc: d("0 yoshdan 12 yoshgacha kiyim.", 'Одежда от 0 до 12 лет.') },
  { name: 'Kids Land', category: 'bolalar-kiyimi', floor: 3, desc: d("Kiyim va o'yinchoqlar.", 'Одежда и игрушки.') },
  { name: 'Tufli Plus', category: 'oyoq-kiyim', floor: 1, desc: d("Ayollar va erkaklar poyabzali.", 'Женская и мужская обувь.') },
  { name: 'Sport Oyoq', category: 'oyoq-kiyim', floor: 1, desc: d("Krossovkalar va sport poyabzali.", 'Кроссовки и спортивная обувь.') },
  { name: 'Charm', category: 'oyoq-kiyim', floor: 2, desc: d("Charm poyabzal va sumkalar.", 'Кожаная обувь и сумки.') },
  { name: 'Go\'zal', category: 'kosmetika', floor: 1, desc: d("Parfyumeriya va kosmetika.", 'Парфюмерия и косметика.') },
  { name: 'Lady Beauty', category: 'kosmetika', floor: 1, desc: d("Pardoz va teri parvarishi.", 'Макияж и уход за кожей.') },
  { name: 'Aroma', category: 'kosmetika', floor: 2, desc: d("Original atirlar.", 'Оригинальные духи.') },
  { name: 'TechZone', category: 'elektronika', floor: 3, desc: d("Telefon va aksessuarlar.", 'Телефоны и аксессуары.') },
  { name: 'Smart Mobile', category: 'elektronika', floor: 3, desc: d("Smartfonlar, ta'mirlash.", 'Смартфоны, ремонт.') },
  { name: 'Noutbuk Markazi', category: 'elektronika', floor: 3, desc: d("Noutbuk va kompyuterlar.", 'Ноутбуки и компьютеры.') },
  { name: 'Sport Master', category: 'sport', floor: 2, desc: d("Sport kiyim va jihozlar.", 'Спортивная одежда и инвентарь.') },
  { name: 'Fitness Pro', category: 'sport', floor: 3, desc: d("Fitnes jihozlari.", 'Фитнес-оборудование.') },
  { name: 'Soat Olami', category: 'aksessuarlar', floor: 1, desc: d("Soatlar va zargarlik.", 'Часы и украшения.') },
  { name: 'Sumka House', category: 'aksessuarlar', floor: 2, desc: d("Sumkalar va hamyonlar.", 'Сумки и кошельки.') },
  { name: 'Zarrin', category: 'aksessuarlar', floor: 1, desc: d("Zargarlik buyumlari.", 'Ювелирные изделия.') },
  { name: 'Uyim', category: 'uy-buyumlari', floor: 3, desc: d("Idish-tovoq va tekstil.", 'Посуда и текстиль.') },
  { name: 'Dasturxon', category: 'uy-buyumlari', floor: 3, desc: d("Oshxona jihozlari.", 'Кухонные принадлежности.') },
  { name: 'Textile Home', category: 'uy-buyumlari', floor: 3, desc: d("Choyshab va pardalar.", 'Постельное бельё и шторы.') },
  { name: 'Osh Markazi', category: 'kafe', floor: 3, desc: d("Milliy taomlar.", 'Национальная кухня.') },
  { name: 'Qahva Time', category: 'kafe', floor: 1, desc: d("Qahva va shirinliklar.", 'Кофе и десерты.') },
  { name: 'Burger Joy', category: 'kafe', floor: 3, desc: d("Tez ovqat.", 'Фастфуд.') },
  { name: 'Yoshlik', category: 'erkaklar-kiyimi', floor: 3, desc: d("Yoshlar uchun kiyim.", 'Молодёжная одежда.') },
  { name: 'Dilnoza', category: 'ayollar-kiyimi', floor: 3, desc: d("Katta o'lchamdagi kiyimlar.", 'Одежда больших размеров.') },
  { name: 'Mini Mir', category: 'bolalar-kiyimi', floor: 1, desc: d("Chaqaloqlar uchun.", 'Для малышей.') },
]

// Unit code of each demo store: F<floor>-<n>, n = order of the store on its floor. Used by the seed and by the map tests.
export function unitCodeFor(index: number): string {
  const s = stores[index]
  const n = stores.slice(0, index + 1).filter((x) => x.floor === s.floor).length
  return `F${s.floor}-${String(n).padStart(2, '0')}`
}

// Stage 4: demo site settings and promotions (all made up). Dates are offsets in days from "now" at seed time,
// so the demo always has running promotions. One expired and one future promotion prove they stay hidden.
export const siteSettings = {
  hours: { uz: 'Har kuni 10:00–22:00', ru: 'Ежедневно 10:00–22:00' },
  address: { uz: "Toshkent sh., Namuna ko'chasi 1 (demo)", ru: 'г. Ташкент, ул. Намуна, 1 (демо)' },
  phone: '+998 71 000 00 00',
  instagram: 'https://instagram.com/',
  telegram: 'baraka_demo',
  mapUrl: 'https://maps.google.com/?q=Tashkent',
}

export const promos: { store: string; title: { uz: string; ru: string }; terms: { uz: string; ru: string }; startDays: number; endDays: number; code?: string }[] = [
  { store: 'Sport Master', title: d2("Sport kiyimga -20%", 'Скидка 20% на спортивную одежду'), terms: d2("Barcha krossovka va sport kiyimlariga.", 'На все кроссовки и спортивную одежду.'), startDays: -3, endDays: 10, code: 'SPORT20' },
  { store: 'Qahva Time', title: d2("Ikkinchi qahva sovg'a", 'Второй кофе в подарок'), terms: d2("Har kuni 10:00–14:00.", 'Ежедневно 10:00–14:00.'), startDays: -1, endDays: 5 },
  { store: 'TechZone', title: d2("Telefon g'iloflariga -30%", 'Скидка 30% на чехлы'), terms: d2("Zaxira bilan cheklangan.", 'Пока есть в наличии.'), startDays: 0, endDays: 20 },
  { store: 'Nafis', title: d2("Yangi kolleksiya", 'Новая коллекция'), terms: d2("Birinchi xaridga -10%.", 'Скидка 10% на первую покупку.'), startDays: -2, endDays: 14, code: 'NAFIS10' },
  // expired: must NOT show
  { store: 'Mardona', title: d2("Eski aksiya (tugagan)", 'Старая акция (закончилась)'), terms: d2("Bu ko'rinmasligi kerak.", 'Не должна показываться.'), startDays: -30, endDays: -1 },
  // not started yet: must NOT show
  { store: 'Gentleman', title: d2("Kelgusi aksiya (hali boshlanmagan)", 'Будущая акция (ещё не началась)'), terms: d2("Bu ham ko'rinmasligi kerak.", 'Тоже не должна показываться.'), startDays: 7, endDays: 14 },
]

function d2(uz: string, ru: string) {
  return { uz, ru }
}
