export const CATEGORIES = [
  {
    id: 'all',
    icon: 'LayoutGrid',
    color: '#FFCC00',
    name: { uz: 'Barchasi', ru: 'Все товары' },
    subcategories: []
  },
  {
    id: 'smartphones',
    icon: 'Smartphone',
    color: '#FF6B00',
    name: { uz: 'Smartfonlar va gadjetlar', ru: 'Смартфоны и гаджеты' },
    subcategories: [
      { uz: 'Flagman smartfonlar', ru: 'Флагманские смартфоны' },
      { uz: 'Aqlli soatlar', ru: 'Умные часы' },
      { uz: 'Quloqchinlar', ru: 'Наушники' }
    ]
  },
  {
    id: 'electronics',
    icon: 'Laptop',
    color: '#3B82F6',
    name: { uz: 'Elektronika va TV', ru: 'Электроника и ТВ' },
    subcategories: [
      { uz: 'Noutbuklar', ru: 'Ноутбуки' },
      { uz: 'Televizorlar', ru: 'Телевизоры' },
      { uz: 'Aqlli kolonka', ru: 'Умные колонки' }
    ]
  },
  {
    id: 'appliances',
    icon: 'Coffee',
    color: '#8B5CF6',
    name: { uz: 'Maishiy texnika', ru: 'Бытовая техника' },
    subcategories: [
      { uz: 'Qahva mashinalari', ru: 'Кофемашины' },
      { uz: 'Changyutkichlar', ru: 'Пылесосы' },
      { uz: 'Oshxona texnikasi', ru: 'Техника для кухни' }
    ]
  },
  {
    id: 'hurmo_food',
    icon: 'Sparkles',
    color: '#D97706',
    name: { uz: 'Hurmo va Oziq-ovqat', ru: 'Хурма и Продукты' },
    subcategories: [
      { uz: 'Qirol hurmosi', ru: 'Королевские финики и хурма' },
      { uz: "Sovg'a to'plamlari", ru: 'Подарочные наборы' },
      { uz: 'Quruq mevalar', ru: 'Сухофрукты и орехи' }
    ]
  },
  {
    id: 'fashion',
    icon: 'ShoppingBag',
    color: '#EC4899',
    name: { uz: 'Kiyim va poyabzal', ru: 'Одежда и обувь' },
    subcategories: [
      { uz: 'Krossovkalar', ru: 'Кроссовки' },
      { uz: 'Ryukzak va sumkalar', ru: 'Рюкзаки и сумки' },
      { uz: 'Kundalik kiyim', ru: 'Повседневная одежда' }
    ]
  },
  {
    id: 'beauty',
    icon: 'Heart',
    color: '#F43F5E',
    name: { uz: "Go'zallik va parfyum", ru: 'Красота и парфюм' },
    subcategories: [
      { uz: 'Yuz parvarishi', ru: 'Уход за лицом' },
      { uz: 'Atirlar', ru: 'Парфюмерия' }
    ]
  },
  {
    id: 'home',
    icon: 'Armchair',
    color: '#10B981',
    name: { uz: 'Uy va ofis', ru: 'Дом и офис' },
    subcategories: [
      { uz: 'Ergonomik kreslolar', ru: 'Эргономичные кресла' },
      { uz: 'Yoritish va dekor', ru: 'Освещение и декор' }
    ]
  }
];

export const CITIES = [
  { id: 'tashkent', name: { uz: 'Toshkent', ru: 'Ташкент' }, speed: { uz: '2 soatda / Ertaga', ru: 'За 2 часа / Завтра' } },
  { id: 'samarkand', name: { uz: 'Samarqand', ru: 'Самарканд' }, speed: { uz: 'Ertaga bepul', ru: 'Завтра бесплатно' } },
  { id: 'bukhara', name: { uz: 'Buxoro', ru: 'Бухара' }, speed: { uz: '1-2 kunda', ru: 'За 1-2 дня' } },
  { id: 'andijan', name: { uz: 'Andijon', ru: 'Андижан' }, speed: { uz: '1-2 kunda', ru: 'За 1-2 дня' } },
  { id: 'fergana', name: { uz: "Farg'ona", ru: 'Фергана' }, speed: { uz: '1-2 kunda', ru: 'За 1-2 дня' } },
  { id: 'namangan', name: { uz: 'Namangan', ru: 'Наманган' }, speed: { uz: '1-2 kunda', ru: 'За 1-2 дня' } }
];

export const PICKUP_POINTS = [
  {
    id: 'pvz-1',
    city: 'tashkent',
    name: { uz: 'Hurmo PVZ — Chilonzor Metro', ru: 'Пункт выдачи Hurmo — м. Чиланзар' },
    address: { uz: "Bunyodkor shoh ko'chasi, 15", ru: 'проспект Бунёдкор, 15' },
    hours: '09:00 – 22:00'
  },
  {
    id: 'pvz-2',
    city: 'tashkent',
    name: { uz: 'Hurmo PVZ — Amir Temur Xiyoboni', ru: 'Пункт выдачи Hurmo — Сквер Амира Темура' },
    address: { uz: "Matbuotchilar ko'chasi, 32", ru: 'ул. Матбуотчилар, 32' },
    hours: '09:00 – 22:00'
  },
  {
    id: 'pvz-3',
    city: 'tashkent',
    name: { uz: 'Hurmo PVZ — Yunusobod Mega', ru: 'Пункт выдачи Hurmo — Юнусабад Мега' },
    address: { uz: "Ahmad Donish ko'chasi, 9B", ru: 'ул. Ахмада Дониша, 9Б' },
    hours: '10:00 – 21:00'
  },
  {
    id: 'pvz-4',
    city: 'samarkand',
    name: { uz: 'Hurmo PVZ — Samarqand Markaz', ru: 'Пункт выдачи Hurmo — Центр Самарканда' },
    address: { uz: "Mirzo Ulug'bek ko'chasi, 44", ru: 'ул. Мирзо Улугбека, 44' },
    hours: '09:00 – 21:00'
  }
];

export const HERO_BANNERS = [
  {
    id: 'banner-1',
    image: '/images/banner-tech.jpg',
    badge: { uz: 'MEGA CHEGIRMALAR -40%', ru: 'МЕГА СКИДКИ ДО -40%' },
    title: {
      uz: 'Flagman texnika va smartfonlar — bugun super narxda!',
      ru: 'Флагманская техника и смартфоны — сегодня по суперцене!'
    },
    subtitle: {
      uz: '0% boshlang‘ich to‘lov, 12 oylik Hurmo Split va 2 soatda bepul yetkazish',
      ru: '0% первый взнос, Hurmo Сплит на 12 месяцев и бесплатная доставка за 2 часа'
    },
    cta: { uz: 'Chegirmalarni ko‘rish', ru: 'Смотреть скидки' },
    filterCategory: 'smartphones',
    accent: '#FFCC00'
  },
  {
    id: 'banner-2',
    image: '/images/banner-hurmo.jpg',
    badge: { uz: 'HURMO SIGNATURE', ru: 'HURMO SIGNATURE' },
    title: {
      uz: 'Saralangan qirol hurmosi va sovg‘abop sharqona to‘plamlar',
      ru: 'Отборная королевская хурма, финики и подарочные восточные наборы'
    },
    subtitle: {
      uz: 'Yangi hosil — to‘g‘ridan-to‘g‘ri bog‘lardan, maxsus premium qadoqda',
      ru: 'Свежий урожай напрямую из садов в премиальной подарочной упаковке'
    },
    cta: { uz: 'To‘plamlarni tanlash', ru: 'Выбрать наборы' },
    filterCategory: 'hurmo_food',
    accent: '#FF6B00'
  },
  {
    id: 'banner-3',
    image: '/images/banner-home.jpg',
    badge: { uz: 'QULAY UY TEXNIKASI', ru: 'УЮТ И ТЕХНИКА ДЛЯ ДОМА' },
    title: {
      uz: 'Qahva mashinalari, aqlli uy va oshxona yordamchilari',
      ru: 'Кофемашины, умный дом и помощники для вашей кухни'
    },
    subtitle: {
      uz: 'Rasmiy kafolat, tekshirilgan sotuvchilar va tezkor topshirish punktlari',
      ru: 'Официальная гарантия, проверенные продавцы и быстрые пункты выдачи'
    },
    cta: { uz: 'Katalogga o‘tish', ru: 'Перейти в каталог' },
    filterCategory: 'appliances',
    accent: '#10B981'
  }
];

export const SEED_PRODUCTS = [
  {
    id: 'prod-1',
    sku: 'HM-1001',
    category: 'smartphones',
    brand: 'Aurelia',
    seller: { name: 'Hurmo Official', rating: 4.9, verified: true },
    title: {
      uz: 'Smartfon Aurelia Pro Max Titanium 256GB, 120Hz OLED',
      ru: 'Смартфон Aurelia Pro Max Titanium 256GB, 120Hz OLED'
    },
    description: {
      uz: "Titan korpusli flagman smartfon: 6.8 dyuymli LTPO AMOLED ekran, 200 MP uchlik professional kamera tizimi, 5000 mA·soat batareya va 65 Vt tezkor quvvatlash. Rasmiy 1 yillik kafolat.",
      ru: 'Флагманский смартфон в титановом корпусе: 6.8-дюймовый LTPO AMOLED экран 120 Гц, тройная камера 200 МП с оптической стабилизацией, батарея 5000 мА·ч и быстрая зарядка 65 Вт.'
    },
    price: 13490000,
    oldPrice: 15990000,
    discountPercent: 16,
    rating: 4.9,
    reviewCount: 342,
    soldCount: 1280,
    stock: 24,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['super_price', 'original', 'fast_delivery'],
    images: ['/images/prod-phone.jpg'],
    variants: [
      { label: { uz: 'Natural Titan 256GB', ru: 'Натуральный титан 256GB' }, colorHex: '#A7A39A', priceDelta: 0 },
      { label: { uz: 'Qora Titan 512GB', ru: 'Чёрный титан 512GB' }, colorHex: '#27272A', priceDelta: 1500000 },
      { label: { uz: 'Oltin Quм 256GB', ru: 'Золотой песок 256GB' }, colorHex: '#D99B52', priceDelta: 300000 }
    ],
    specs: [
      { key: { uz: 'Ekran', ru: 'Экран' }, value: { uz: '6.8" LTPO AMOLED, 120Hz', ru: '6.8" LTPO AMOLED, 120 Гц' } },
      { key: { uz: 'Xotira', ru: 'Память' }, value: { uz: '12 GB RAM / 256 GB', ru: '12 ГБ ОЗУ / 256 ГБ' } },
      { key: { uz: 'Kamera', ru: 'Камера' }, value: { uz: '200 MP + 48 MP + 12 MP', ru: '200 МП + 48 МП + 12 МП' } },
      { key: { uz: 'Batareya', ru: 'Аккумулятор' }, value: { uz: '5000 mA·soat, 65W', ru: '5000 мА·ч, 65 Вт' } }
    ],
    isFlashDeal: true,
    isUserCreated: false,
    reviews: [
      {
        id: 'rev-1',
        author: 'Sardorbek A.',
        rating: 5,
        date: '2026-11-20',
        text: {
          uz: "2 soatda yetkazib berishdi, qutisi muhrlangan original ekan. Kamerasi kechasi ham zo'r oladi.",
          ru: 'Доставили за 2 часа, коробка с пломбой, оригинал. Камера снимает ночью отлично.'
        }
      },
      {
        id: 'rev-2',
        author: 'Елена К.',
        rating: 5,
        date: '2026-11-18',
        text: {
          uz: 'Muddatli to‘lovga oldim, juda qulay va tez rasmiylashtirildi.',
          ru: 'Оформила в Сплит, всё очень удобно и быстро.'
        }
      }
    ]
  },
  {
    id: 'prod-2',
    sku: 'HM-1002',
    category: 'hurmo_food',
    brand: 'Hurmo Bog‘lari',
    seller: { name: 'Hurmo Official', rating: 5.0, verified: true },
    title: {
      uz: "Qirol Hurmosi va Medjool Xurmo Sovg'a To'plami, 1.5 kg",
      ru: 'Подарочный набор: Королевская хурма и финики Меджул, 1.5 кг'
    },
    description: {
      uz: "O'zbekiston quyoshida pishgan saralangan quritilgan va yangi hurmo hamda yirik Medjool xurmolari, yong'oq va bodom bilan bezatilgan premium yog'och qutida.",
      ru: 'Отборная солнечная узбекская хурма и крупные королевские финики Меджул с миндалём и грецким орехом в подарочной деревянной шкатулке.'
    },
    price: 245000,
    oldPrice: 320000,
    discountPercent: 23,
    rating: 5.0,
    reviewCount: 518,
    soldCount: 3420,
    stock: 85,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 3,
    badges: ['hit', 'super_price', 'fast_delivery'],
    images: ['/images/prod-dates.jpg'],
    variants: [
      { label: { uz: 'Standart 1.5 kg', ru: 'Стандарт 1.5 кг' }, colorHex: '#D97706', priceDelta: 0 },
      { label: { uz: 'VIP Quti 3 kg', ru: 'VIP Коробка 3 кг' }, colorHex: '#92400E', priceDelta: 210000 }
    ],
    specs: [
      { key: { uz: 'Vazni', ru: 'Вес' }, value: { uz: '1500 g', ru: '1500 г' } },
      { key: { uz: 'Tarkibi', ru: 'Состав' }, value: { uz: '100% tabiiy, shakarsiz', ru: '100% натуральный, без сахара' } },
      { key: { uz: 'Qadoq', ru: 'Упаковка' }, value: { uz: 'Ekologik yog‘och quti', ru: 'Эко-шкатулка из дерева' } }
    ],
    isFlashDeal: true,
    isUserCreated: false,
    reviews: [
      {
        id: 'rev-3',
        author: 'Dilnoza M.',
        rating: 5,
        date: '2026-11-24',
        text: {
          uz: "Mehmondorchilik uchun oldik, ko'rinishi ham ta'mi ham ajoyib!",
          ru: 'Брали в подарок гостям — и вид, и вкус просто восхитительные!'
        }
      }
    ]
  },
  {
    id: 'prod-3',
    sku: 'HM-1003',
    category: 'electronics',
    brand: 'NordBook',
    seller: { name: 'TexnoWorld UZ', rating: 4.8, verified: true },
    title: {
      uz: 'Noutbuk NordBook Air M4 14" 16GB/512GB SSD Kumush',
      ru: 'Ноутбук NordBook Air M4 14" 16GB/512GB SSD Серебристый'
    },
    description: {
      uz: "Yengil va kuchli ultrabuk ish, dasturlash va dizayn uchun. 18 soatgacha avtonom ishlash, Retina IPS displey va jim sovitish tizimi.",
      ru: 'Тонкий и мощный ультрабук для работы, кода и дизайна. До 18 часов автономной работы, яркий Retina IPS экран и бесшумное охлаждение.'
    },
    price: 11850000,
    oldPrice: 13900000,
    discountPercent: 15,
    rating: 4.9,
    reviewCount: 186,
    soldCount: 490,
    stock: 14,
    delivery: { express2h: false, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['original', 'super_price'],
    images: ['/images/prod-laptop.jpg'],
    variants: [
      { label: { uz: '16GB / 512GB', ru: '16ГБ / 512ГБ' }, colorHex: '#D4D4D8', priceDelta: 0 },
      { label: { uz: '24GB / 1TB', ru: '24ГБ / 1ТБ' }, colorHex: '#52525B', priceDelta: 2400000 }
    ],
    specs: [
      { key: { uz: 'Ekran', ru: 'Дисплей' }, value: { uz: '14.2" 2.8K IPS 120Hz', ru: '14.2" 2.8K IPS 120 Гц' } },
      { key: { uz: 'Protsessor', ru: 'Процессор' }, value: { uz: '10-yadro Ultra Pro', ru: '10-ядерный Ultra Pro' } },
      { key: { uz: 'Vazni', ru: 'Вес' }, value: { uz: '1.24 kg', ru: '1.24 кг' } }
    ],
    isFlashDeal: true,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-4',
    sku: 'HM-1004',
    category: 'smartphones',
    brand: 'SoundCore',
    seller: { name: 'AudioLab', rating: 4.9, verified: true },
    title: {
      uz: 'Simsiz quloqchin SoundCore Studio ANC Qora-Oltin',
      ru: 'Беспроводные наушники SoundCore Studio ANC Чёрно-золотые'
    },
    description: {
      uz: "Faol shovqinni bosish (ANC 45 dB), Hi-Res Audio LDAC kodek, 60 soatlik batareya va yumshoq xotirali yostiqchalar.",
      ru: 'Активное шумоподавление ANC 45 дБ, поддержка Hi-Res LDAC, до 60 часов музыки и мягкие амбушюры с эффектом памяти.'
    },
    price: 1290000,
    oldPrice: 1790000,
    discountPercent: 28,
    rating: 4.8,
    reviewCount: 410,
    soldCount: 2150,
    stock: 42,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['super_price', 'fast_delivery', 'hit'],
    images: ['/images/prod-headphones.jpg'],
    variants: [
      { label: { uz: 'Qora / Shampan', ru: 'Чёрный / Шампань' }, colorHex: '#18181B', priceDelta: 0 },
      { label: { uz: 'Oq / Kumush', ru: 'Белый / Серебро' }, colorHex: '#E4E4E7', priceDelta: 0 }
    ],
    specs: [
      { key: { uz: 'Bluetooth', ru: 'Bluetooth' }, value: { uz: '5.4 Multipoint', ru: '5.4 Мультипоинт' } },
      { key: { uz: 'Avtonomlik', ru: 'Автономность' }, value: { uz: '60 soatgacha', ru: 'До 60 часов' } },
      { key: { uz: 'Shovqin bosish', ru: 'Шумоподавление' }, value: { uz: 'Gibrid ANC 45dB', ru: 'Гибридное ANC 45 дБ' } }
    ],
    isFlashDeal: true,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-5',
    sku: 'HM-1005',
    category: 'smartphones',
    brand: 'PulseWatch',
    seller: { name: 'Hurmo Official', rating: 4.9, verified: true },
    title: {
      uz: 'Aqlli soat PulseWatch Ultra Titanium 49mm Orange',
      ru: 'Умные часы PulseWatch Ultra Titanium 49мм Оранжевые'
    },
    description: {
      uz: "Sapfir shisha, 100 metr suvga chidamlilik, ikki chastotali GPS, yurak urishi va uyqu monitoringi. 5 kun zaryadsiz ishlaydi.",
      ru: 'Сапфировое стекло, водозащита 100 м, двухчастотный GPS, мониторинг пульса, SpO2 и сна. До 5 дней на одном заряде.'
    },
    price: 2690000,
    oldPrice: 3490000,
    discountPercent: 23,
    rating: 4.8,
    reviewCount: 229,
    soldCount: 870,
    stock: 19,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['original', 'fast_delivery'],
    images: ['/images/prod-watch.svg'],
    variants: [
      { label: { uz: 'Hurmo Apelsin', ru: 'Оранжевая хурма' }, colorHex: '#F97316', priceDelta: 0 },
      { label: { uz: 'Tungi Qora', ru: 'Ночной чёрный' }, colorHex: '#18181B', priceDelta: 0 }
    ],
    specs: [
      { key: { uz: 'Korpus', ru: 'Корпус' }, value: { uz: 'Titan 49 mm', ru: 'Титан 49 мм' } },
      { key: { uz: 'Suvdan himoya', ru: 'Влагозащита' }, value: { uz: '10 ATM / IP68', ru: '10 ATM / IP68' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-6',
    sku: 'HM-1006',
    category: 'appliances',
    brand: 'BaristaPro',
    seller: { name: 'Uy Texnika', rating: 4.8, verified: true },
    title: {
      uz: 'Avtomatik qahva mashinasi BaristaPro Espresso 15 Bar',
      ru: 'Автоматическая кофемашина BaristaPro Espresso 15 Бар'
    },
    description: {
      uz: "Italiya pompasi 15 Bar, o'rnatilgan konussimon don tegirmoni va kapuchinator. Bir tugma bilan Espresso, Latte va Kapuchino tayyorlang.",
      ru: 'Итальянская помпа 15 бар, встроенная коническая кофемолка и мощный капучинатор. Эспрессо, Латте и Капучино в одно касание.'
    },
    price: 4290000,
    oldPrice: 5400000,
    discountPercent: 21,
    rating: 4.9,
    reviewCount: 154,
    soldCount: 412,
    stock: 11,
    delivery: { express2h: false, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['super_price', 'original'],
    images: ['/images/prod-coffee.jpg'],
    specs: [
      { key: { uz: 'Bosim', ru: 'Давление' }, value: { uz: '15 Bar', ru: '15 Бар' } },
      { key: { uz: 'Quvvat', ru: 'Мощность' }, value: { uz: '1450 Vt', ru: '1450 Вт' } },
      { key: { uz: 'Idish hajmi', ru: 'Резервуар воды' }, value: { uz: '1.8 litr', ru: '1.8 литра' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-7',
    sku: 'HM-1007',
    category: 'appliances',
    brand: 'AeroClean',
    seller: { name: 'Uy Texnika', rating: 4.7, verified: true },
    title: {
      uz: 'Simsiz changyutkich AeroClean V12 Cyclone 220AW',
      ru: 'Беспроводной пылесос AeroClean V12 Cyclone 220AW'
    },
    description: {
      uz: "Yengil simsiz vertikal changyutkich lazerli chang yoritgichi va HEPA filtri bilan. Gilam va parketni bir o'tishda tozalaydi.",
      ru: 'Лёгкий вертикальный пылесос с лазерной подсветкой пыли, HEPA-фильтром и до 65 минут автономной уборки.'
    },
    price: 3150000,
    oldPrice: 3950000,
    discountPercent: 20,
    rating: 4.8,
    reviewCount: 198,
    soldCount: 640,
    stock: 17,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['fast_delivery', 'hit'],
    images: ['/images/prod-vacuum.jpg'],
    specs: [
      { key: { uz: 'So‘rish kuchi', ru: 'Мощность всасывания' }, value: { uz: '220 AW', ru: '220 AW' } },
      { key: { uz: 'Ishlash vaqti', ru: 'Время работы' }, value: { uz: '65 daqiqa', ru: '65 минут' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-8',
    sku: 'HM-1008',
    category: 'appliances',
    brand: 'ChefAir',
    seller: { name: 'Oshxona Plus', rating: 4.9, verified: true },
    title: {
      uz: 'Aerogril ChefAir Digital 6.5L yog‘siz pishirish',
      ru: 'Аэрогриль ChefAir Digital 6.5 л без масла'
    },
    description: {
      uz: "8 ta avtomatik dastur, sensorli boshqaruv, qizdirish 360° havo oqimi bilan — kartoshka fri, tovuq va pishiriqlar yog'siz qarsildoq bo'ladi.",
      ru: '8 автоматических программ, сенсорный дисплей и 360° циркуляция воздуха — хрустящая корочка практически без масла.'
    },
    price: 1120000,
    oldPrice: 1480000,
    discountPercent: 24,
    rating: 4.9,
    reviewCount: 312,
    soldCount: 1490,
    stock: 34,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 6,
    badges: ['super_price', 'hit', 'fast_delivery'],
    images: ['/images/prod-airfryer.svg'],
    specs: [
      { key: { uz: 'Hajmi', ru: 'Объём' }, value: { uz: '6.5 litr', ru: '6.5 литра' } },
      { key: { uz: 'Quvvat', ru: 'Мощность' }, value: { uz: '1800 Vt', ru: '1800 Вт' } }
    ],
    isFlashDeal: true,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-9',
    sku: 'HM-1009',
    category: 'electronics',
    brand: 'Hurmo Sound',
    seller: { name: 'Hurmo Official', rating: 4.9, verified: true },
    title: {
      uz: 'Aqlli kolonka Hurmo Mini Station 360° Hi-Fi',
      ru: 'Умная колонка Hurmo Mini Station 360° Hi-Fi'
    },
    description: {
      uz: "Uyingiz uchun ixcham va jarangdor ovozli aqlli kolonka. Bluetooth, Wi-Fi, ovozli boshqaruv va tungi yoritish halqasi bilan.",
      ru: 'Компактная умная колонка с насыщенным объёмным звуком 360°, Wi-Fi, Bluetooth и тёплой LED-подсветкой.'
    },
    price: 690000,
    oldPrice: 890000,
    discountPercent: 22,
    rating: 4.8,
    reviewCount: 275,
    soldCount: 1750,
    stock: 50,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 6,
    badges: ['new', 'fast_delivery'],
    images: ['/images/prod-speaker.jpg'],
    specs: [
      { key: { uz: 'Ovoz kuchi', ru: 'Мощность звука' }, value: { uz: '24 Vt', ru: '24 Вт' } },
      { key: { uz: 'Ulanish', ru: 'Подключение' }, value: { uz: 'Wi-Fi / BT 5.3', ru: 'Wi-Fi / BT 5.3' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-10',
    sku: 'HM-1010',
    category: 'fashion',
    brand: 'StepAir',
    seller: { name: 'Moda Tashkent', rating: 4.7, verified: true },
    title: {
      uz: 'Krossovkalar StepAir Velocity White-Amber (39-44)',
      ru: 'Кроссовки StepAir Velocity White-Amber (39-44)'
    },
    description: {
      uz: "Nafas oluvchi to'rli ustki qism va yumshoq EVA taglik — yugurish va kundalik yurish uchun juda qulay.",
      ru: 'Дышащий сетчатый верх и амортизирующая подошва EVA — идеальны для бега и повседневной ходьбы.'
    },
    price: 540000,
    oldPrice: 750000,
    discountPercent: 28,
    rating: 4.7,
    reviewCount: 142,
    soldCount: 820,
    stock: 28,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 6,
    badges: ['super_price', 'fast_delivery'],
    images: ['/images/prod-sneakers.jpg'],
    variants: [
      { label: { uz: '40 o‘lcham', ru: 'Размер 40' }, colorHex: '#F4F4F5', priceDelta: 0 },
      { label: { uz: '41 o‘lcham', ru: 'Размер 41' }, colorHex: '#F4F4F5', priceDelta: 0 },
      { label: { uz: '42 o‘lcham', ru: 'Размер 42' }, colorHex: '#F4F4F5', priceDelta: 0 },
      { label: { uz: '43 o‘lcham', ru: 'Размер 43' }, colorHex: '#F4F4F5', priceDelta: 0 }
    ],
    specs: [
      { key: { uz: 'Material', ru: 'Материал' }, value: { uz: 'Tekstil / EKO-charm', ru: 'Текстиль / Эко-кожа' } },
      { key: { uz: 'Mavsum', ru: 'Сезон' }, value: { uz: 'Bahor / Yoz / Kuz', ru: 'Весна / Лето / Осень' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-11',
    sku: 'HM-1011',
    category: 'fashion',
    brand: 'UrbanPack',
    seller: { name: 'Moda Tashkent', rating: 4.8, verified: true },
    title: {
      uz: 'Shahar ryukzagi UrbanPack 16" Noutbuk uchun, suv o‘tkazmaydi',
      ru: 'Городской рюкзак UrbanPack для ноутбука 16", водоотталкивающий'
    },
    description: {
      uz: "Yomg'irdan himoyalangan mustahkam mato, alohida yumshoq noutbuk bo'limi va tashqi USB zaryadlash porti.",
      ru: 'Износостойкая влагозащитная ткань, защищённый отсек для ноутбука 16" и встроенный внешний USB-порт.'
    },
    price: 380000,
    oldPrice: 490000,
    discountPercent: 22,
    rating: 4.8,
    reviewCount: 95,
    soldCount: 510,
    stock: 40,
    delivery: { express2h: false, tomorrow: true, freePvz: true },
    installmentMonths: 3,
    badges: ['hit'],
    images: ['/images/prod-backpack.jpg'],
    specs: [
      { key: { uz: 'Sig‘im', ru: 'Объём' }, value: { uz: '22 litr', ru: '22 литра' } },
      { key: { uz: 'Noutbuk bo‘limi', ru: 'Отсек для ноутбука' }, value: { uz: '16 dyuymgacha', ru: 'До 16 дюймов' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-12',
    sku: 'HM-1012',
    category: 'beauty',
    brand: 'Saffron Botanics',
    seller: { name: 'Beauty Garden', rating: 4.9, verified: true },
    title: {
      uz: 'Yuz parvarishi to‘plami Saffron Botanics Vitamin C Serum + Krem',
      ru: 'Набор ухода за лицом Saffron Botanics Сыворотка с витамином C + Крем'
    },
    description: {
      uz: "Terini yorituvchi va namlovchi tabiiy kompleks: vitamin C, gialuron kislotasi va za'faron ekstrakti.",
      ru: 'Увлажняющий и сияющий комплекс с витамином С, гиалуроновой кислотой и экстрактом шафрана.'
    },
    price: 310000,
    oldPrice: 420000,
    discountPercent: 26,
    rating: 4.9,
    reviewCount: 264,
    soldCount: 1120,
    stock: 60,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 3,
    badges: ['super_price', 'fast_delivery'],
    images: ['/images/prod-serum.svg'],
    specs: [
      { key: { uz: 'Hajmi', ru: 'Объём' }, value: { uz: '30 ml + 50 ml', ru: '30 мл + 50 мл' } },
      { key: { uz: 'Teri turi', ru: 'Тип кожи' }, value: { uz: 'Barcha turlar uchun', ru: 'Для всех типов кожи' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-13',
    sku: 'HM-1013',
    category: 'electronics',
    brand: 'VisionQ',
    seller: { name: 'TexnoWorld UZ', rating: 4.8, verified: true },
    title: {
      uz: 'Televizor VisionQ 55" 4K QLED Smart TV Google TV',
      ru: 'Телевизор VisionQ 55" 4K QLED Smart TV на Google TV'
    },
    description: {
      uz: "Ramkasiz QLED 4K ekran, Dolby Vision va Dolby Atmos ovoz, tezkor Google TV tizimi va ovozli pult.",
      ru: 'Безрамочный 4K QLED экран, поддержка Dolby Vision и Dolby Atmos, шустрый Google TV и голосовой пульт.'
    },
    price: 5990000,
    oldPrice: 7490000,
    discountPercent: 20,
    rating: 4.8,
    reviewCount: 118,
    soldCount: 310,
    stock: 9,
    delivery: { express2h: false, tomorrow: true, freePvz: false },
    installmentMonths: 12,
    badges: ['super_price', 'original'],
    images: ['/images/prod-tv.jpg'],
    specs: [
      { key: { uz: 'Diagonal', ru: 'Диагональ' }, value: { uz: '55 dyuym (140 sm)', ru: '55 дюймов (140 см)' } },
      { key: { uz: 'Aniqlik', ru: 'Разрешение' }, value: { uz: '3840x2160 4K QLED', ru: '3840x2160 4K QLED' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-14',
    sku: 'HM-1014',
    category: 'home',
    brand: 'ErgoSeat',
    seller: { name: 'Ofis Mebel', rating: 4.8, verified: true },
    title: {
      uz: 'Ergonomik ofis kreslosi ErgoSeat Mesh Pro Qora',
      ru: 'Эргономичное офисное кресло ErgoSeat Mesh Pro Чёрное'
    },
    description: {
      uz: "Belni qo'llab-quvvatlovchi moslashuvchan mexanizm, nafas oluvchi setka, 3D qo'ltiq va mustahkam alyuminiy tayanch.",
      ru: 'Адаптивная поддержка поясницы, дышащая сетка, 3D-подлокотники и надёжная алюминиевая крестовина.'
    },
    price: 1890000,
    oldPrice: 2450000,
    discountPercent: 23,
    rating: 4.8,
    reviewCount: 87,
    soldCount: 295,
    stock: 15,
    delivery: { express2h: false, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    badges: ['hit'],
    images: ['/images/prod-chair.jpg'],
    specs: [
      { key: { uz: 'Maksimal yuklama', ru: 'Макс. нагрузка' }, value: { uz: '150 kg', ru: '150 кг' } },
      { key: { uz: 'Kafolat', ru: 'Гарантия' }, value: { uz: '2 yil', ru: '2 года' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-15',
    sku: 'HM-1015',
    category: 'appliances',
    brand: 'NutriMix',
    seller: { name: 'Oshxona Plus', rating: 4.7, verified: true },
    title: {
      uz: 'Statsionar blender NutriMix Pro 1400W Shisha idish',
      ru: 'Стационарный блендер NutriMix Pro 1400Вт Стеклянный кувшин'
    },
    description: {
      uz: "Muz maydalash, smuzi va sho'rvalar uchun 6 pichoqli yapon po'latidan yasalgan kuchli blender.",
      ru: 'Мощный блендер с 6 ножами из японской стали для колки льда, смузи и крем-супов.'
    },
    price: 780000,
    oldPrice: 980000,
    discountPercent: 20,
    rating: 4.7,
    reviewCount: 128,
    soldCount: 540,
    stock: 23,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 6,
    badges: ['fast_delivery'],
    images: ['/images/prod-blender.svg'],
    specs: [
      { key: { uz: 'Quvvat', ru: 'Мощность' }, value: { uz: '1400 Vt', ru: '1400 Вт' } },
      { key: { uz: 'Idish', ru: 'Кувшин' }, value: { uz: '1.75 L qalin shisha', ru: '1.75 л закалённое стекло' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  },
  {
    id: 'prod-16',
    sku: 'HM-1016',
    category: 'beauty',
    brand: 'Samarkand Amber',
    seller: { name: 'Beauty Garden', rating: 5.0, verified: true },
    title: {
      uz: 'Parfyum Samarkand Amber Oud Eau de Parfum 100ml',
      ru: 'Парфюм Samarkand Amber Oud Eau de Parfum 100 мл'
    },
    description: {
      uz: "Sharqona amber, ud daraxti, za'faron va vanil notalari uyg'unlashgan turg'un va hashamatli atir.",
      ru: 'Стойкий восточный аромат с нотами золотой амбры, уда, шафрана и тёплой ванили.'
    },
    price: 890000,
    oldPrice: 1200000,
    discountPercent: 26,
    rating: 5.0,
    reviewCount: 173,
    soldCount: 615,
    stock: 31,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 6,
    badges: ['new', 'original', 'fast_delivery'],
    images: ['/images/prod-perfume.svg'],
    specs: [
      { key: { uz: 'Hajm', ru: 'Объём' }, value: { uz: '100 ml', ru: '100 мл' } },
      { key: { uz: 'Turg‘unlik', ru: 'Стойкость' }, value: { uz: '12+ soat', ru: '12+ часов' } }
    ],
    isFlashDeal: false,
    isUserCreated: false,
    reviews: []
  }
];
