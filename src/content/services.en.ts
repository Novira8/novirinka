// Страница Services — тексты EN.
// Цены меняются ЗДЕСЬ (и в калькуляторе — отдельный файл данных).

export const services = {
  meta: {
    // ≤60 / ≤160 знаков, цифры в начале (GEO, 👑 Ирина 14.12); цены сверять с разделом prices ниже
    title: 'Websites, bots and visuals for small business — Novirinka',
    description:
      'Websites from €75, ready in 1 to 7 days. Telegram bots from €85, product videos from €30. Open prices and a calculator. Iryna Novorodovska, Italy.',
    // ДАТА ЦЕН — менять ВРУЧНУЮ, когда меняются цены (👑 Ирина 14.12: не автоматом при каждой сборке). Обе строки + RU-файл.
    updated: { iso: '2026-12-14', text: 'Prices updated 14 December 2026' },
  },
  // Разделы сбоку (точка «вы здесь»)
  rail: [
    { id: 'top', label: 'Services' },
    { id: 'you', label: 'Sound like you?' },
    { id: 'why', label: 'Why Novirinka' },
    { id: 'prices', label: 'Prices' },
    { id: 'work', label: 'Work' },
    { id: 'faq', label: 'Questions' },
    { id: 'your-price', label: 'Your price' },
  ],
  hero: {
    h1: "Customers can't find you online? Let's make sure they can.",
    lead: "A simple, beautiful website for your business: your services, your prices, a button to contact you. If you like, a helper in Telegram that answers customers while you're busy.",
    lead2: 'Design, website and texts in one pair of hands. One person, one conversation, one price.',
    cta: 'How much will my website cost?',
    reply: 'Reply within one day, 8:00–21:00 Italy time.',
    byline: 'Iryna Novorodovska · websites for small businesses and those just starting out · Abruzzo, Italy',
  },
  you: {
    h2: 'Does this sound like you?',
    items: [
      { q: 'People ask me the same questions every day: prices, hours, where I am.', a: 'Your prices, hours and address are on one clear page, so people find the answer before they ask. A helper in Telegram can answer the most common questions at any time of day.' },
      { q: "I only have Instagram, and new customers don't find me there.", a: 'A website shows up in Google, and AI chats like ChatGPT can read it. The page is written to answer what your customers search for.' },
      { q: 'I tried to make a website myself and gave up. Too many buttons.', a: "You don't press any buttons. Just tell me about your business, and your site will be built for you. Later you can change prices, photos and texts yourself, with a simple guide. Or send the changes, and they will be done for you." },
      { q: "I don't know what a website costs, and I'm afraid to ask.", a: 'All prices are open on this page. The calculator shows your price in one minute, before you write to me.' },
      { q: 'My posts look different every time. No one recognises my business.', a: 'One style for your business: colours, fonts and post templates. Every post is recognisably yours.' },
      { q: "I miss messages when I'm busy with work.", a: 'Requests from your website arrive in your Telegram and email within a minute, with the name and contact. Nothing gets lost.' },
    ],
  },
  why: {
    h2: 'Why Novirinka',
    items: [
      { t: '1–7 days', d: 'From a one-page card in 1–2 days to a multi-page website.' },
      { t: 'Fixed price', d: 'You know the price before we start. No surprises at the end.' },
      { t: 'Multilingual', d: "Your site can speak your customers' language, whichever language they speak." },
      { t: 'Your data stays yours', d: "The site doesn't pass your visitors' data to Google or other companies. European privacy law asks for this." },
      { t: 'Clear to Google and AI', d: 'Written so Google and AI assistants like ChatGPT, Gemini and Perplexity can read it: clear facts, questions and answers.' },
      { t: 'Tested for real', d: 'Every tool is tested first on a real business: the Novirinka shop on Etsy.' },
    ],
  },
  prices: {
    h2: 'Prices',
    intro: 'Open prices, from the simplest version. The calculator adds what you choose and shows the total.',
    cta: 'Calculate my price',
    groups: [
      {
        name: 'Websites',
        rows: [
          { name: 'One-page business card', price: 'from €75', hint: 'One page: who you are, what you offer, how to reach you. Ready in 1–2 days.' },
          { name: 'Website for a business', price: 'from €125', hint: 'One long page: services, prices, photos, questions and answers. Ready in 3–5 days.' },
          { name: 'Multi-page website', price: 'from €290', hint: '5 pages included. Ready in 5–7 days.' },
        ],
        sub: {
          name: 'Made for your kind of business',
          rows: [
            { name: 'Event page', price: 'from €60' },
            { name: 'Portfolio website', price: 'from €95' },
            { name: 'Booking page: clients book a time with you online', price: 'from €125' },
            { name: 'Shop window for makers and sellers', price: 'from €125' },
            { name: 'Page for a B&B or guest house', price: 'from €125' },
          ],
        },
        addons: {
          name: 'Add-ons',
          rows: [
            { name: 'Extra page', price: '+€45' },
            { name: 'Extra language', price: '+€40' },
          ],
        },
        note: 'Every website includes: works on phones, a button to contact you, texts written for Google and AI, 3 pictures in your style, 2 rounds of changes, 14 days of free fixes after launch. The website address and hosting are paid separately, usually €10–20 a year.',
      },
      {
        name: 'Calculators and dashboards',
        rows: [
          { name: 'Price calculator for your website', price: 'from €95', hint: 'Clients see their price themselves.' },
          { name: 'Dashboard from your table', price: 'from €115', hint: 'Your sales or orders table as clear charts.' },
        ],
      },
      {
        name: 'Telegram bots and AI visibility',
        rows: [
          { name: 'Telegram helper (bot)', price: 'from €85' },
          { name: 'AI visibility check', price: 'from €109', hint: 'Do ChatGPT, Gemini and Perplexity name your business? Report and improved texts.' },
        ],
      },
      {
        name: 'Visuals and print',
        rows: [
          { name: 'Product video', price: 'from €30' },
          { name: 'Gift certificate design', price: 'from €25' },
          { name: 'Packaging / label', price: 'from €85' },
          { name: 'Print design', price: 'from €19' },
          { name: 'Text for a page', price: 'from €40 (short €25)' },
        ],
      },
      {
        name: 'After launch',
        rows: [
          { name: 'Website care', price: '€29/month or €20/hour' },
        ],
        note: 'The first 14 days after launch, small changes are free.',
      },
    ],
  },
  faq: {
    h2: 'Questions and answers',
    items: [
      { q: 'Why do I need a website?', a: "Because people look for businesses in Google and, more and more, ask AI assistants like ChatGPT, Gemini and Perplexity. Instagram alone doesn't show up there. A website is your own page: your prices, your address and a button to contact you. It is open day and night." },
      { q: 'Do I have to pay for a website every year?', a: "Yes, a small amount: for the website address (like yourname.com) and the place where your site lives online. It's usually from €10–20 a year. The exact amount is agreed before we start." },
      { q: 'How long does it take?', a: 'From 1 to 7 days from the day everything is ready: texts, prices, photos. The date is agreed before we start.' },
      { q: 'What do I need to give you?', a: "Just tell me about your business: what you offer, your prices, how to contact you. Photos help, but if you don't have good ones, pictures can be made in your style." },
      { q: "What if I don't like it?", a: 'Before the site is built, you see a sketch and say what to change. Two rounds of changes are included, and small fixes after the launch are free for 14 days.' },
      { q: 'Will the website be mine?', a: "Yes. The website address is registered in your name, and you get all the files. You don't depend on me." },
      { q: 'Will ChatGPT recommend my business?', a: 'No one can promise that. AI assistants choose on their own. What helps is a site that is easy for them to read: clear facts, prices, questions and answers. An AI visibility check shows where you stand before and after.' },
      { q: 'Do you work with clients outside Italy?', a: 'Yes. All work is online, wherever you are. Everything is agreed in writing, by message or email, so nothing gets lost.' },
      { q: 'How do I pay?', a: "By PayPal, in euros. Before we start, we agree in writing on what's included, the price and the date. You pay 60% before the work starts and 40% when the site is ready as agreed. The PayPal invoice comes by email. You can pay with PayPal or any bank card." },
    ],
  },
  final: {
    h2: 'Find out your price in one minute',
    text: "Choose what you need, and the calculator shows the price and the date right away. Take your time: no calls and no pressure. Questions are always welcome: everything will be explained step by step, and together we'll find what is right for your business.",
    cta: 'Calculate my price',
    reply: 'Reply within one day, 8:00–21:00 Italy time.',
  },
};
