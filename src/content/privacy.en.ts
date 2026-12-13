// Privacy Policy сайта — EN (основной текст). Образец: telegram-bot-zayavki/privacy-bot.html + ii-bot-master/references/privacy-i-zakon.md.
// GDPR ст. 13. Обещания = код: форма (QuotePage.astro), воркер (этап 4: отправленные не храним, неотправленные 7 дней).
// ⚠️ Проверить у юриста (бриф п. 5). При смене хостинга (GitHub Pages → novirinka.com) — обновить раздел «Where the data goes» и дату.

export const privacy = {
  meta: {
    title: 'Privacy Policy — Novirinka',
    description: 'How the Novirinka website handles the data you send with the request form: what, why, where, for how long, and your rights under the GDPR.',
  },
  h1: 'Privacy Policy',
  sub: 'Website novirinka.com and its request form · under Article 13 of EU Regulation 2016/679 (GDPR) · last updated 11 December 2026',
  note: '',
  short: {
    h: 'In short',
    items: [
      'The site has no cookies, no analytics and no advertising trackers. Fonts and pictures are loaded from this site only.',
      'Data is collected only when you send the request form: your name, your e-mail or Telegram, your message and your calculation.',
      'The request goes to a private Telegram chat and to the Novirinka mailbox. It is used only to reply to you.',
      'You can ask at any time to see, correct or delete your data.',
    ],
  },
  sections: [
    {
      h: 'Data controller',
      p: ['Iryna Novorodovska (Novirinka), Italy.', 'E-mail: magic@novirinka.com · Telegram: @Novirinka'],
    },
    {
      h: 'What data we process',
      list: [
        'What you write in the request form: your name, your e-mail address or Telegram username, your message (optional) and the calculation you chose in the price calculator.',
        'Date and time of the request and the language of the page.',
        'Your IP address, as for any website: the hosting services receive it to deliver the pages and protect them. The form receiver keeps only a one-way code (hash) of it, for 10 minutes, to stop mass sending. The address itself is not stored.',
      ],
      p: ['The site does not ask for your phone number, home address or payment details. It uses no cookies and no analytics. The “Pause motion” button remembers your choice in your own browser (local storage); this setting never leaves your device.'],
    },
    {
      h: 'Purposes and legal basis',
      list: [
        'To reply to your request and prepare an offer: steps taken at your request before entering into a contract (Art. 6(1)(b) GDPR).',
        'To meet legal obligations, such as tax obligations, if the request becomes an order (Art. 6(1)(c) GDPR).',
        'To protect the form from spam and mass sending: legitimate interest (Art. 6(1)(f) GDPR).',
      ],
    },
    {
      h: 'Do you have to provide the data?',
      p: ['No. Without a name and a way to contact you, it is not possible to reply to a request. You can also write directly to Telegram @Novirinka or to magic@novirinka.com without using the form.'],
    },
    {
      h: 'Automated decisions',
      p: ['The calculator only shows an approximate price. It makes no decisions about you and carries out no profiling (Art. 22 GDPR). The exact price is agreed by people, in writing.'],
    },
    {
      h: 'Where the data goes',
      list: [
        'Website hosting: GitHub Pages, GitHub, Inc. (United States). It receives your IP address to deliver the pages.',
        'Form receiver: Cloudflare Workers, Cloudflare, Inc. (United States), servers in many countries, including the EU.',
        'Telegram: the request arrives in a private Telegram chat that only the controller can access. Telegram Messenger Inc. is based outside the European Economic Area and processes messages as an independent controller under its own privacy policy; its EU representative is the European Data Protection Office (EDPO), Brussels.',
        'E-mail: a copy of the request arrives at magic@novirinka.com; Cloudflare forwards it to the controller’s mailbox at Google (Google LLC, United States).',
      ],
      p: ['Transfers of data to GitHub, Cloudflare and Google in the United States rely on the EU-U.S. Data Privacy Framework, in which these companies participate. The data is not sold and is not passed to anyone for marketing.'],
    },
    {
      h: 'How long we keep it',
      list: [
        'The form receiver does not store requests that were delivered: it passes them on and forgets them.',
        'If a request cannot be delivered (for example, Telegram does not answer), it is kept in Cloudflare storage for up to 7 days so that it is not lost. It is deleted as soon as it has been read, and in any case automatically after 7 days.',
        'Requests in the Telegram chat and in the mailbox are kept for as long as needed to reply, and no longer than 12 months after the last contact, unless the law requires longer periods (for example, tax records).',
      ],
    },
    {
      h: 'Your rights',
      p: [
        'You can at any time request access to your data, its correction or deletion, restriction of processing and data portability, and you can object to processing (Arts. 15–22 GDPR). Write to magic@novirinka.com or Telegram @Novirinka. We reply within one month.',
        'You also have the right to lodge a complaint with the Italian data protection authority, Garante per la protezione dei dati personali: www.garanteprivacy.it.',
      ],
    },
    {
      h: 'Updates',
      p: ['This policy may be updated. The date of the latest version is shown at the top.'],
    },
  ],
  back: 'Back to the price calculator',
};
