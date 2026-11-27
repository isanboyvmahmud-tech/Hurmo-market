export function formatPrice(amount) {
  const num = Math.round(Number(amount) || 0);
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function getText(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.uz || field.ru || '';
}

export const SELLER_TEMPLATES = [
  {
    id: 'hurmo',
    label: { uz: 'Saralangan Hurmo / Meva', ru: 'Отборная Хурма / Фрукты' },
    category: 'hurmo_food',
    title: {
      uz: "Saralangan Shokoladli Qirol Hurmosi, 1 kg qadoq",
      ru: 'Отборная Королевская Шоколадная Хурма, 1 кг'
    },
    brand: 'Hurmo Bog‘lari',
    price: 95000,
    oldPrice: 130000,
    description: {
      uz: "Yangi terilgan, shirali va vitaminlarga boy tabiiy O'zbekiston hurmosi. Maxsus ekologik qutida ehtiyotkorlik bilan yetkaziladi.",
      ru: 'Свежесобранная, сочная и богатая витаминами натуральная узбекская хурма в бережной эко-упаковке.'
    },
    specs: [
      { key: { uz: 'Vazni', ru: 'Вес' }, value: { uz: '1000 g', ru: '1000 г' } },
      { key: { uz: 'Kelib chiqishi', ru: 'Происхождение' }, value: { uz: "O'zbekiston", ru: 'Узбекистан' } },
      { key: { uz: 'Saqlash', ru: 'Хранение' }, value: { uz: '+2°C ... +8°C', ru: '+2°C ... +8°C' } }
    ]
  },
  {
    id: 'smartphone',
    label: { uz: 'Smartfon / Gadjet', ru: 'Смартфон / Гаджет' },
    category: 'smartphones',
    title: {
      uz: 'Yangi Avlod Smartfon 8/256GB 120Hz AMOLED',
      ru: 'Смартфон Нового Поколения 8/256GB 120Hz AMOLED'
    },
    brand: 'Hurmo Tech',
    price: 4290000,
    oldPrice: 4990000,
    description: {
      uz: "Yuqori aniqlikdagi AMOLED ekran, tezkor protsessor, 108 MP asosiy kamera va 5000 mA·soat kuchli batareya bilan jihozlangan zamonaviy smartfon.",
      ru: 'Современный смартфон с ярким AMOLED-экраном, мощным процессором, камерой 108 МП и аккумулятором 5000 мА·ч.'
    },
    specs: [
      { key: { uz: 'Xotira', ru: 'Память' }, value: { uz: '8 GB / 256 GB', ru: '8 ГБ / 256 ГБ' } },
      { key: { uz: 'Ekran', ru: 'Экран' }, value: { uz: '6.7" AMOLED 120Hz', ru: '6.7" AMOLED 120 Гц' } },
      { key: { uz: 'Kafolat', ru: 'Гарантия' }, value: { uz: '12 oy rasmiy', ru: '12 мес. официальная' } }
    ]
  },
  {
    id: 'fashion',
    label: { uz: 'Kiyim / Poyabzal', ru: 'Одежда / Обувь' },
    category: 'fashion',
    title: {
      uz: 'Zamonaviy Premium Krossovka va Kundalik To‘plam',
      ru: 'Стильные Премиальные Кроссовки и Повседневный Образ'
    },
    brand: 'UrbanStyle',
    price: 460000,
    oldPrice: 620000,
    description: {
      uz: "Kundalik kiyish uchun juda yengil, nafas oluvchi matodan tikilgan va zamonaviy dizaynga ega sifatli mahsulot.",
      ru: 'Лёгкая, дышащая и невероятно удобная модель в современном стиле для повседневной носки.'
    },
    specs: [
      { key: { uz: 'Material', ru: 'Материал' }, value: { uz: '100% sifatli tekstil', ru: '100% качественный текстиль' } },
      { key: { uz: 'O‘lchamlar', ru: 'Размеры' }, value: { uz: '38 – 44', ru: '38 – 44' } }
    ]
  },
  {
    id: 'appliance',
    label: { uz: 'Uy va Oshxona texnikasi', ru: 'Техника для дома' },
    category: 'appliances',
    title: {
      uz: 'Aqlli Oshxona Yordamchisi Pro 1500W',
      ru: 'Умный Кухонный Помощник Pro 1500Вт'
    },
    brand: 'HomeComfort',
    price: 1190000,
    oldPrice: 1550000,
    description: {
      uz: "Uyda taom va ichimliklarni tez hamda oson tayyorlash uchun ishonchli va energiya tejovchi maishiy texnika.",
      ru: 'Надёжная и энергоэффективная техника для быстрого приготовления блюд и напитков дома.'
    },
    specs: [
      { key: { uz: 'Quvvat', ru: 'Мощность' }, value: { uz: '1500 Vt', ru: '1500 Вт' } },
      { key: { uz: 'Kafolat', ru: 'Гарантия' }, value: { uz: '1 yil', ru: '1 год' } }
    ]
  }
];

export function generateAutoDetails(rawTitle, selectedCategory) {
  const cleanTitle = (rawTitle || '').trim();
  const matchedTemplate =
    SELLER_TEMPLATES.find((t) => t.category === selectedCategory) || SELLER_TEMPLATES[0];

  const lower = cleanTitle.toLowerCase();
  let autoCategory = selectedCategory || matchedTemplate.category;
  if (!selectedCategory) {
    if (/phone|iphone|samsung|xiaomi|smart|soat|watch|airpods|naushnik|quloqchin/.test(lower)) {
      autoCategory = 'smartphones';
    } else if (/hurmo|xurmo|meva|choy|asal|yongoq|olma|non|oziq/.test(lower)) {
      autoCategory = 'hurmo_food';
    } else if (/kiyim|krossovka|futbolka|kurtka|sumka|tufli|ko'ylak/.test(lower)) {
      autoCategory = 'fashion';
    } else if (/kofe|blender|tefal|changyut|pech|muzlat/.test(lower)) {
      autoCategory = 'appliances';
    }
  }

  const tpl = SELLER_TEMPLATES.find((t) => t.category === autoCategory) || matchedTemplate;

  const titleUz = cleanTitle || tpl.title.uz;
  const titleRu = cleanTitle || tpl.title.ru;

  return {
    category: autoCategory,
    titleUz,
    titleRu,
    brand: tpl.brand,
    price: tpl.price,
    oldPrice: tpl.oldPrice,
    descriptionUz: cleanTitle
      ? `${cleanTitle} — yuqori sifatli mahsulot, tekshirilgan sotuvchidan tez yetkazib berish va qulay Hurmo Split muddatli to‘lov imkoniyati bilan.`
      : tpl.description.uz,
    descriptionRu: cleanTitle
      ? `${cleanTitle} — качественный товар от проверенного продавца с быстрой доставкой и выгодной рассрочкой Hurmo Сплит.`
      : tpl.description.ru,
    specs: tpl.specs.map((s) => ({
      keyUz: s.key.uz,
      keyRu: s.key.ru,
      valUz: s.value.uz,
      valRu: s.value.ru
    }))
  };
}
