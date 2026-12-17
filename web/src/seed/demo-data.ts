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
