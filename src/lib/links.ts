// Все ссылки внутри сайта — через u(), чтобы сайт работал и на GitHub Pages (с подпапкой), и на novirinka.com.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => `${BASE}${path.startsWith('/') ? path : '/' + path}`;

export type Lang = 'en' | 'ru';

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
} as const;

export const UI = {
  en: { quote: 'Get a quote', quoteHref: '/quote/', menu: 'Menu', close: 'Close menu', home: 'Novirinka — home', privacy: 'Privacy Policy', motionOff: 'Pause motion', motionOn: 'Play motion', write: 'Write to me', askBot: 'Or ask the bot', made: 'Digital greeting cards and gift certificates, created with AI tools. Websites, bots and visuals for small business.' },
  ru: { quote: 'Узнать цену', quoteHref: '/ru/quote/', menu: 'Меню', close: 'Закрыть меню', home: 'Novirinka — главная', privacy: 'Политика конфиденциальности', motionOff: 'Остановить движение', motionOn: 'Включить движение', write: 'Написать мне', askBot: 'Или спросите бота', made: 'Цифровые открытки и подарочные сертификаты, созданные с помощью ИИ. Сайты, боты и визуал для малого бизнеса.' },
} as const;
