// Витрина работ «залами».
// На Services — эти работы; на странице Work потом те же залы, но все работы.
// Файлы — site/public/work/ (prep_work.py 10.12 + prep_work_1112.py 11.12, всё «для показа», QR нигде не читается).
// Подписи: без тире, без «Я», без TikTok-языка.
//
// «всю галерею подгони под высоту, распредели без пустот»; «обрезанный сертификат потерял красоту».
// → У ВСЕХ рам во всех залах одна высота. Работы не растягиваются и не режутся: если ряд короче зала, рамы расходятся
//   по ширине ровными промежутками (как картины на стене). `crop` — только где разрешено: дашборд чуть с обеих сторон
//   (по центру), Dolcezza — верх страницы (чтобы стала крупнее). `stack` — две работы одна над другой в одной раме-колонке.
export type T = { en: string; ru: string };
// alt — подпись картинки для Google и незрячих: что ВИДНО на работе (👑 Ирина 14.12), лотос-декор остаётся пустым
export type WorkItem = { file: string; video?: boolean; w: number; h: number; crop?: number; pos?: string; stack?: string[]; tag: T; cap: T; alt?: T };
export type Hall = { id: string; fill?: boolean; title: T; story: T; price: T; items: WorkItem[] };

const V = (file: string, tag: T, cap: T, w = 540, h = 960): WorkItem => ({ file, video: true, w, h, tag, cap });
const I = (file: string, w: number, h: number, tag: T, cap: T, o: { crop?: number; pos?: string; stack?: string[]; alt?: T } = {}): WorkItem => ({ file, w, h, tag, cap, ...o });

const tVideo = { en: 'Video', ru: 'Видео' };
const tCard = { en: 'Musical card', ru: 'Музыкальная открытка' };

export const work = {
  h2: { en: 'Gallery of work', ru: 'Галерея работ' },
  rail: { en: 'Work', ru: 'Работы' },
  all: { en: 'See all work →', ru: 'Посмотреть все работы →' },
  open: { en: 'Open larger', ru: 'Открыть крупно' },
  close: { en: 'Close', ru: 'Закрыть' },
  halls: [
    {
      id: 'paintings',
      title: { en: 'Paintings', ru: 'Картины' },
      story: { en: 'Italy in oil style. The painting comes alive: the camera gently leads the eye to the heart of it.', ru: 'Италия в стиле масла. Картина оживает: камера плавно ведёт взгляд к главному.' },
      price: { en: 'Video for your product: from €30 →', ru: 'Видео для вашего товара: от 30 € →' },
      items: [
        V('italy-day13', tVideo, { en: 'An old stone bridge at sunset, Rome.', ru: 'Старый каменный мост на закате, Рим.' }),
        V('italy-day10', tVideo, { en: 'An Advent window in Tuscany, candles on the sill.', ru: 'Адвентское окно в Тоскане, свечи на подоконнике.' }),
        V('italy-day11', tVideo, { en: 'The Spanish Steps in Rome, a Christmas tree at the foot.', ru: 'Испанская лестница в Риме, ёлка у ступеней.' }),
        V('maneki-cats', { en: 'Image set', ru: 'Набор картинок' }, { en: 'Lucky Maneki cats. A set of talisman images.', ru: 'Котики Манэки на удачу. Набор картинок-талисманов.' }, 540, 540),
      ],
    },
    {
      id: 'character',
      title: { en: 'Character and video', ru: 'Персонаж и видео' },
      story: { en: 'One character, many stories. Kiki is recognised in every scene.', ru: 'Один персонаж, много историй. Кики узнают в каждой сцене.' },
      price: { en: 'Video for social media: from €30 →', ru: 'Видео для соцсетей: от 30 € →' },
      items: [
        V('kiki-red-carpet', tVideo, { en: 'Kiki, our glamorous goat, on the red carpet.', ru: 'Кики, наша гламурная козочка, на красной дорожке.' }),
        V('kiki-cabriolet', tVideo, { en: 'Kiki and her pink convertible.', ru: 'Кики и розовый кабриолет.' }),
        V('kiki-manicure', { en: 'Meme video', ru: 'Видео-мем' }, { en: 'Kiki at the nail salon. A short funny video for social media.', ru: 'Кики в маникюрном салоне. Короткое смешное видео для соцсетей.' }),
        V('kiki-cards', { en: 'Video cards', ru: 'Видео-открытки' }, { en: 'Kiki video cards for the New Year.', ru: 'Видео-открытки с Кики к Новому году.' }),
      ],
    },
    {
      // сертификаты — НЕ в зале открыток («это не их зал»); здесь только открытки, в том числе именные
      id: 'cards',
      title: { en: 'Cards', ru: 'Открытки' },
      story: { en: 'Cards that sing and answer a touch. They can carry a name.', ru: 'Открытки, которые поют и отвечают на касание пальца. Можно с именем.' },
      price: { en: 'Prices for visuals and print →', ru: 'Цены на визуал и полиграфию →' },
      items: [
        V('qr-card-cat-finger', tCard, { en: 'Touch the gift, and the card sings. Slide a finger, and sparkles follow it.', ru: 'Коснитесь подарка, и открытка запоёт. Проведите пальцем, и за ним побегут искры.' }),
        V('qr-card-named', { en: 'Musical card with a name', ru: 'Именная музыкальная открытка' }, { en: 'The name appears in the greeting, and the hedgehog answers a touch.', ru: 'Имя в поздравлении, а ёжик отвечает на касание.' }),
        V('qr-card-capybara-finger', tCard, { en: 'Touch the animal for a surprise.', ru: 'Коснитесь зверька, и будет сюрприз.' }),
        V('sofia-card', { en: 'Personal video card', ru: 'Именная видео-открытка' }, { en: 'The tree lights up, then the greeting with a name appears.', ru: 'Ёлка зажигается, и появляется поздравление с именем.' }),
      ],
    },
    {
      // Две широкие работы рядом: у зала своя высота рам (fill), иначе он уменьшил бы все остальные залы
      id: 'certificates',
      fill: true,
      title: { en: 'Gift certificates', ru: 'Сертификаты' },
      story: { en: 'Gift certificates with an oil-style painting: for a business and for the holidays.', ru: 'Подарочные сертификаты с картиной в стиле масла: для бизнеса и к праздникам.' },
      price: { en: 'Gift certificate design: from €25 →', ru: 'Дизайн сертификата: от 25 € →' },
      items: [
        I('certificate-m3', 1000, 512, { en: 'For a business', ru: 'Для бизнеса' }, { en: 'Thank partners and clients with a painting of Italy.', ru: 'Благодарность партнёрам и клиентам с картиной Италии.' },
          { alt: { en: 'Gift certificate for business partners: an oil-style painting of an old stone bridge over a river in Rome at sunset, with For, From and Gift lines.', ru: 'Подарочный сертификат для партнёров: картина в стиле масла, старый каменный мост над рекой в Риме на закате, строки «Кому», «От кого», «Подарок».' } }),
        I('certificate-r07', 1000, 512, { en: 'For Christmas', ru: 'К Рождеству' }, { en: 'A holiday gift with a Christmas tree in Italy.', ru: 'Праздничный подарок с рождественской ёлкой в Италии.' },
          { alt: { en: 'Christmas gift certificate: an oil-style painting of a decorated tree on a piazza in Rome, twin domed churches behind it at sunset.', ru: 'Рождественский сертификат: картина в стиле масла, нарядная ёлка на площади в Риме, за ней две церкви-близнеца с куполами на закате.' } }),
      ],
    },
    {
      id: 'websites',
      title: { en: 'Websites and numbers', ru: 'Сайты и цифры' },
      story: { en: 'Websites, calculators and posts that work for a business.', ru: 'Сайты, калькуляторы и посты, которые работают на дело.' },
      price: { en: 'Website for a business: from €125 →', ru: 'Сайт для бизнеса: от 125 € →' },
      items: [
        I('dolcezza-site', 462, 1000, { en: 'Website', ru: 'Сайт' }, { en: 'Website for a home bakery, with a cake price calculator.', ru: 'Сайт для домашней кондитерской с калькулятором цены торта.' }, { crop: 0.62, pos: 'top', alt: { en: 'Phone view of the Dolcezza home bakery website: a lilac cake with purple butterflies and gold rings, cakes made to order in Navelli.', ru: 'Сайт домашней кондитерской Dolcezza на экране телефона: сиреневый торт с бабочками и золотыми кольцами, торты на заказ в Навелли.' } }),
        I('dashboard', 1000, 625, { en: 'Dashboard', ru: 'Дашборд' }, { en: 'Sales dashboard: numbers you can read at a glance.', ru: 'Дашборд продаж: цифры понятны с первого взгляда.' }, { crop: 1.25, pos: 'center top', alt: { en: 'Sales dashboard for a household goods supplier: revenue cards and a monthly bar chart of sales to retail chains, 2017 to 2020.', ru: 'Дашборд продаж поставщика товаров для дома: карточки выручки и столбики продаж в торговые сети по месяцам, 2017–2020.' } }),
        I('mike-pc-post', 1000, 1000, { en: 'Social post', ru: 'Пост' }, { en: 'Social media post for a computer repair shop.', ru: 'Пост для соцсетей мастерской по ремонту компьютеров.' },
          { alt: { en: 'Square social media post for a computer repair shop: dark background, orange chip icon, warranty, free diagnostics and a booking button.', ru: 'Квадратный пост для мастерской по ремонту компьютеров: тёмный фон, оранжевый значок микросхемы, гарантия, бесплатная диагностика и кнопка записи.' } }),
      ],
    },
  ] as Hall[],
};
