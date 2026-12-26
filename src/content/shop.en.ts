// Страница Shop — тексты EN.
// Цен на сайте нет: кнопка ведёт на Etsy, там покупатель видит свою валюту и налог.
// Объявления Etsy сверены вживую 12.12.2026 (20 активных, 4 адвента заморожены).

const L = (id: string) => `https://www.etsy.com/listing/${id}`;

export const shop = {
  meta: {
    // ≤60 / ≤160 знаков (GEO, 👑 Ирина 14.12): котики и «для клиентов» у сертификатов — обязательно
    title: 'Digital cards and gift certificates from Italy — Novirinka',
    description:
      'Musical QR cards, Kiki video cards, lucky cats, gift certificates for clients and a card with any name in 1 day. Oil-style, made with AI tools. On Etsy.',
    // ДАТА — менять ВРУЧНУЮ, когда меняются товары на странице (👑 Ирина 14.12). Обе строки + RU-файл.
    updated: { iso: '2026-12-26', text: 'Updated 26 December 2026' },
  },
  rail: [
    { id: 'top', label: 'Shop' },
    { id: 'collections', label: 'Collections' },
    { id: 'faq', label: 'Questions' },
    { id: 'your-price', label: 'Etsy' },
  ],
  hero: {
    byline: 'Novirinka shop · digital greeting cards and gift certificates · from Italy',
    h1: 'Greeting cards and gift certificates you can give today',
    lead: 'Musical QR cards, video cards with Kiki the goat, gift certificates for your clients and a Christmas card with any name. Created with AI tools in the style of oil painting.',
    lead2: 'You buy on Etsy and get the files right away.',
    promo: { text: '−25% on everything until 6 January 2027', code: 'NOVIRINKA25', where: 'at Etsy checkout' },
    cta: 'See the collections',
    cta2: 'Visit the Etsy shop',
  },
  collections: {
    h2: 'Collections',
    see: 'See it on Etsy',
    items: [
      // 26.12.2026: валентинки первыми; 20.02.2027 убрать вместе с объявлениями на Etsy
      {
        id: 'valentine',
        big: true,
        title: 'Valentine card with your names: Venice',
        text: 'Cupid’s arrow writes two names in gold, then your date and your wish appear. An 18-second video with music. Two paintings to choose from: a carnival at sunset or a ball by the old portal. Ready in 1–2 days; for February 14, we recommend ordering by February 12.',
        langs: 'Title in English',
        media: { file: 'valentine-venice', video: true, w: 600, h: 928 },
        alt: 'Animated Valentine card: a couple in carnival costumes by the water in Venice at sunset, the names Sofia & Luca in gold',
        main: L('4648930465'),
        more: [],
      },
      {
        id: 'valentine-moto',
        big: true,
        title: 'Valentine card with your names: two motorcycles',
        text: 'Cupid flies along an evening street with a trail of red hearts, and his arrow writes your names. At the end two motorcycles stand side by side, just like the two of you. The painting and the music are your choice. Ready in 1–2 days.',
        langs: 'Title in English',
        media: { file: 'valentine-moto', video: true, w: 720, h: 720 },
        alt: 'Animated Valentine card: two motorcycles on a cobbled evening street, red hearts and the names Anna & Marco in gold',
        main: L('4649038076'),
        more: [],
      },
      {
        id: 'qr',
        title: 'Musical Christmas cards with a QR code',
        text: 'Print the card at home and sign it. Your friend scans the QR code with a phone, and a small Christmas scene comes to life: snow, lights and music. 4 designs, 2 cards in each set. The animation stays online for at least a year.',
        langs: 'English · Italian and German',
        media: { file: 'qr-cards-set3', video: true, w: 540, h: 960 },
        alt: 'Musical Christmas card set with a cat and an owl, the animated scene plays on a phone',
        main: L('4607009768'),
        more: [{ label: 'IT · DE', href: L('4606989851') }, { label: 'All 4 designs', href: 'shop' }],
      },
      {
        id: 'kiki',
        title: 'Kiki, the glam goat of 2027',
        text: 'For those who enjoy a good joke. Two animated video cards for Christmas and New Year, with a toast by the tree and fireworks. And a set of 7 video gift certificates: red carpet, spa day, party night. Sent by phone, in any messenger.',
        langs: 'Cards in English · certificates in English or Italian',
        media: { file: 'kiki-cards', video: true, w: 540, h: 960 },
        alt: 'Kiki the glam goat raises a glass by the Christmas tree in an animated video card',
        main: L('4617325012'),
        more: [{ label: 'Certificates EN', href: L('4617531636') }, { label: 'IT', href: L('4617533640') }],
      },
      {
        id: 'business',
        title: 'Gift certificates for your clients',
        text: 'For salons, studios and small shops. 3 sets of 3 printable certificates with oil-style views of Italy and New Year wishes, with space to write the name and the gift. Business use included.',
        langs: 'English · Italian and German',
        media: { file: 'shop-business-f1', video: false, w: 1000, h: 512 },
        alt: 'Business gift certificate with an oil-style fountain square in Rome at sunset and the wish May the Best Multiply and All Fall into Place',
        main: L('4609313340'),
        more: [{ label: 'IT · DE', href: L('4609294561') }, { label: 'All 6 sets', href: 'shop' }],
      },
      {
        id: 'name',
        title: 'A Christmas card with any name',
        text: 'A navy night and a golden Christmas tree, with the name you choose. You get a 15-second animated video to send and a 5×7 card to print. 7 languages. Ready within 1 day after your order.',
        langs: '7 languages',
        media: { file: 'sofia-card', video: true, w: 540, h: 960 },
        alt: 'Navy Christmas card with a golden tree and the name Sofia',
        main: L('4601829741'),
        more: [],
      },
      {
        id: 'cats',
        title: 'Lucky cats for the whole year',
        text: '21 Lucky Cat designs in a painted porcelain style, pink and navy. And 19 cats under neon city lights, with a bonus lucky cat. Print them for a wall, a desk or a small gift.',
        langs: 'Instant download',
        media: { file: 'maneki-cats', video: true, w: 540, h: 540 },
        alt: 'Lucky Cat figurines in painted porcelain style, pink and navy',
        main: L('4601742489'),
        more: [{ label: 'Night City cats', href: L('4601743909') }],
      },
      {
        id: 'advent',
        seasonal: 'Seasonal · back in October 2027',
        title: 'Advent calendars',
        text: '24 oil-style views of Rome and Venice at Christmas, and a kids’ calendar with coloring pages and games. They return before next Christmas. Would you like a calendar made just for you, with your own pictures or as a video?',
        langs: '',
        media: { file: 'shop-advent-italy', video: false, w: 1200, h: 900 },
        alt: 'Advent in Italy: printable cards with oil-style views of the Colosseum, St Peter’s Square, the Rialto and the Spanish Steps at Christmas',
        media2: { file: 'shop-kids-advent', w: 1200, h: 900, alt: 'Printable kids Advent calendar Christmas Workshop with coloring pages' },
        main: '',
        custom: 'Ask for a custom version',
        more: [],
      },
    ],
  },
  faq: {
    h2: 'Questions',
    items: [
      { q: 'How do I get the files?', a: 'Right after payment on Etsy. They are waiting in your Etsy account under Purchases, ready to download. Cards with names are made to order and arrive in 1–2 days.' },
      { q: 'Can I print at home?', a: 'Yes, the printable cards and certificates are made for a home printer. Thick matte paper is recommended. Colours on paper may look a little different from the screen.' },
      { q: 'Are the designs made with AI?', a: 'Yes, they are created with AI tools. The oil-style views of Italy are based on our own photos.' },
      { q: 'How do I use the code?', a: 'Add the items to your Etsy cart and enter NOVIRINKA25 at checkout. The discount is 25% and works until 6 January 2027.' },
      { q: 'Is there a version in my language?', a: 'Most designs come in English, Italian and German, and the name card in 7 languages. Need another language? Write to Novirinka.' },
    ],
  },
  final: {
    h2: 'The holiday passes, the framed AI art stays',
    text: 'All purchases are made on Etsy: secure payment and instant download.',
    cta: 'Visit the Etsy shop',
  },
};
