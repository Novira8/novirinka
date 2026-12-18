// Все ссылки внутри сайта — через u(), чтобы сайт работал и на GitHub Pages (с подпапкой), и на novirinka.com.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => `${BASE}${path.startsWith('/') ? path : '/' + path}`;

export type Lang = 'en' | 'ru' | 'it' | 'uk'; // 18.12.2026: + итальянский (👑 Ирина: на «tu»); 19.12.2026: + украинский (👑 на «ви»)

// Адрес страницы на нужном языке: '/services/' → '/it/services/'
export const LANGS = ['en', 'it', 'ru', 'uk'] as const;
// Подпись на кнопке языка. Код языка 'uk' (адрес /uk/, hreflang), но на кнопке «UA»: «UK» читается как Великобритания.
export const LANG_SHORT = { en: 'EN', it: 'IT', ru: 'RU', uk: 'UA' } as const;
export const pathFor = (l: Lang, path: string) => (l === 'en' ? path : `/${l}${path}`);

// Внешние адреса — только наши.
export const EXT = {
  telegram: 'https://t.me/Novirinka',
  bot: 'https://t.me/NovirinkaBot', // «или спросите бота» — отвечает RU/IT/EN
  tiktok: 'https://www.tiktok.com/@novirinka.art',
  // 13.12.2026: ?coupon= ставит скидку сама, Etsy добавляет метку Share & Save (проверено). ⏰ 06.01.2027 код кончится — убрать ?coupon=.
  etsy: 'https://novirinka.etsy.com/?coupon=NOVIRINKA25',
  etsyClean: 'https://novirinka.etsy.com', // для schema (sameAs/url) — без кода
  email: 'magic@novirinka.com',
};

export const NAV = {
  en: [
    // 16.12.2026 (👑 Ирина): появилась главная — первым пунктом, иначе на неё не вернуться
    { href: '/', label: 'Home', sign: '' },
    { href: '/shop/', label: 'Shop', sign: 'lotus' },
    { href: '/services/', label: 'Services', sign: 'siyanie' },
    // 15.12.2026 (👑 Ирина): «Галерея» ведёт в залы работ на странице Services. Отдельная страница — после ответа куратора.
    // 16.12.2026 (👑 Ирина, совет куратора): в меню все главные разделы — цены и расчёт цены.
    { href: '/services/#prices', label: 'Prices', sign: '' },
    { href: '/services/#work', label: 'Gallery', sign: '' },
    { href: '/quote/', label: 'Get a quote', sign: '' },
    // Work пока скрыт.
    // { href: '/work/', label: 'Work', sign: '' },
    // About и Reviews пока скрыты.
    // { href: '/about/', label: 'About', sign: 'kartush' },
    // { href: '/reviews/', label: 'Reviews', sign: 'ankh-heart' },
  ],
  ru: [
    { href: '/ru/', label: 'Главная', sign: '' },
    { href: '/ru/shop/', label: 'Магазин', sign: 'lotus' },
    { href: '/ru/services/', label: 'Услуги', sign: 'siyanie' },
    { href: '/ru/services/#prices', label: 'Цены', sign: '' },
    { href: '/ru/services/#work', label: 'Галерея', sign: '' },
    { href: '/ru/quote/', label: 'Узнать цену', sign: '' },
    // { href: '/ru/work/', label: 'Работы', sign: '' },
    // { href: '/ru/about/', label: 'Обо мне', sign: 'kartush' },
    // { href: '/ru/reviews/', label: 'Отзывы', sign: 'ankh-heart' },
  ],
  it: [
    { href: '/it/', label: 'Home', sign: '' },
    { href: '/it/shop/', label: 'Negozio', sign: 'lotus' },
    { href: '/it/services/', label: 'Servizi', sign: 'siyanie' },
    { href: '/it/services/#prices', label: 'Prezzi', sign: '' },
    { href: '/it/services/#work', label: 'Galleria', sign: '' },
    { href: '/it/quote/', label: 'Preventivo', sign: '' },
  ],
  uk: [
    { href: '/uk/', label: 'Головна', sign: '' },
    { href: '/uk/shop/', label: 'Магазин', sign: 'lotus' },
    { href: '/uk/services/', label: 'Послуги', sign: 'siyanie' },
    { href: '/uk/services/#prices', label: 'Ціни', sign: '' },
    { href: '/uk/services/#work', label: 'Галерея', sign: '' },
    { href: '/uk/quote/', label: 'Дізнатися ціну', sign: '' },
  ],
} as const;

export const UI = {
  en: { quote: 'Get a quote', quoteHref: '/quote/', menu: 'Menu', close: 'Close menu', home: 'Novirinka — home', privacy: 'Privacy Policy', motionOff: 'Pause motion', motionOn: 'Play motion', write: 'Write to me', askBot: 'Or ask the bot', made: 'Digital greeting cards and gift certificates, created with AI tools. Websites, bots and visuals for small business.' },
  ru: { quote: 'Узнать цену', quoteHref: '/ru/quote/', menu: 'Меню', close: 'Закрыть меню', home: 'Novirinka — главная', privacy: 'Политика конфиденциальности', motionOff: 'Остановить движение', motionOn: 'Включить движение', write: 'Написать мне', askBot: 'Или спросите бота', made: 'Цифровые открытки и подарочные сертификаты, созданные с помощью ИИ. Сайты, боты и визуал для малого бизнеса.' },
  // 18.12.2026: «Узнать цену» → «Preventivo» (дословное «Chiedi un preventivo» не влезает в лого)
  it: { quote: 'Preventivo', quoteHref: '/it/quote/', menu: 'Menu', close: 'Chiudi menu', home: 'Novirinka — home', privacy: 'Informativa sulla privacy', motionOff: 'Ferma le animazioni', motionOn: 'Riattiva le animazioni', write: 'Scrivimi', askBot: 'Oppure chiedi al bot', made: "Biglietti d'auguri digitali e buoni regalo, creati con strumenti di IA. Siti web, bot e grafica per piccole attività." },
  uk: { quote: 'Дізнатися ціну', quoteHref: '/uk/quote/', menu: 'Меню', close: 'Закрити меню', home: 'Novirinka — головна', privacy: 'Політика конфіденційності', motionOff: 'Зупинити рух', motionOn: 'Увімкнути рух', write: 'Написати мені', askBot: 'Або запитайте бота', made: 'Цифрові листівки та подарункові сертифікати, створені за допомогою ШІ. Сайти, боти та візуал для малого бізнесу.' },
} as const;

// Мелкие подписи шапки, подвала и каркаса страницы
export const CHROME = {
  en: { siteLang: 'Site language', mainMenu: 'Main menu', onPage: 'On this page', site: 'Site', reply: 'Reply within a day.', seeWork: 'See the work',
    copyright: 'Novirinka · Iryna Novorodovska', place: 'Abruzzo, Italy', toast: 'Address copied: magic@novirinka.com. You can paste it into your email.', locale: 'en_US' },
  ru: { siteLang: 'Язык сайта', mainMenu: 'Основное меню', onPage: 'Разделы страницы', site: 'Сайт', reply: 'Ответ в течение дня.', seeWork: 'Смотреть работы',
    copyright: 'Novirinka · Ирина Новородовская', place: 'Абруццо, Италия', toast: 'Адрес скопирован: magic@novirinka.com. Можно вставить его в свою почту.', locale: 'ru_RU' },
  it: { siteLang: 'Lingua del sito', mainMenu: 'Menu principale', onPage: 'In questa pagina', site: 'Sito', reply: 'Rispondo entro un giorno.', seeWork: 'Guarda i lavori',
    copyright: 'Novirinka · Iryna Novorodovska', place: 'Abruzzo, Italia', toast: 'Indirizzo copiato: magic@novirinka.com. Puoi incollarlo nella tua email.', locale: 'it_IT' },
  uk: { siteLang: 'Мова сайту', mainMenu: 'Головне меню', onPage: 'Розділи сторінки', site: 'Сайт', reply: 'Відповідь протягом дня.', seeWork: 'Переглянути роботи',
    copyright: 'Novirinka · Ірина Новородовська', place: 'Абруццо, Італія', toast: 'Адресу скопійовано: magic@novirinka.com. Можна вставити її у свою пошту.', locale: 'uk_UA' },
} as const;

export const LANG_NAME = { en: 'English', it: 'Italiano', ru: 'Русский', uk: 'Українська' } as const;
