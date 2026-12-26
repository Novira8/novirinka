// Pagina Negozio — testi IT (18.12.2026, 👑 на «tu»). Устройство — как shop.en.ts.
// Для итальянцев главная кнопка ведёт на объявление IT·DE, где оно есть; английское — во «more».
// Правила магазина: «in stile olio / creato con l'IA» (не «dipinti a olio»), «картины останутся», не только для семьи, рекомендации вместо указаний.
import type { shop as EN } from './shop.en';

const L = (id: string) => `https://www.etsy.com/listing/${id}`;

export const shop: typeof EN = {
  meta: {
    // ≤60 / ≤160 знаков (GEO)
    title: 'Biglietti digitali e buoni regalo dall’Italia — Novirinka',
    description:
      'Biglietti musicali con QR, biglietti video di Kiki, gatti portafortuna, buoni regalo per i clienti, biglietto con qualsiasi nome in 1 giorno. In stile olio, creati con l’IA. Su Etsy.',
    // ДАТА — менять ВРУЧНУЮ вместе с товарами (и в shop.en.ts / shop.ru.ts)
    updated: { iso: '2026-12-26', text: 'Aggiornato al 26 dicembre 2026' },
  },
  rail: [
    { id: 'top', label: 'Negozio' },
    { id: 'collections', label: 'Collezioni' },
    { id: 'faq', label: 'Domande' },
    { id: 'your-price', label: 'Etsy' },
  ],
  hero: {
    byline: 'Negozio Novirinka · biglietti digitali e buoni regalo · dall’Italia',
    // 18.12 (DeepL): «Biglietti» без «d’auguri» читается как «билеты»
    h1: 'Biglietti d’auguri e buoni regalo, pronti da donare oggi',
    lead: 'Biglietti musicali con QR, biglietti video con la capretta Kiki, buoni regalo per i tuoi clienti e un biglietto di Natale con qualsiasi nome. Creati con strumenti di IA in stile pittura a olio.',
    lead2: 'Acquisti su Etsy e ricevi subito i file.',
    promo: { text: '−25% su tutto fino al 6 gennaio 2027', code: 'NOVIRINKA25', where: 'al pagamento su Etsy' },
    cta: 'Guarda le collezioni',
    cta2: 'Vai al negozio su Etsy',
  },
  collections: {
    h2: 'Collezioni',
    see: 'Vedi su Etsy',
    items: [
      // 26.12.2026: валентинки первыми; 20.02.2027 убрать вместе с объявлениями на Etsy
      {
        id: 'valentine',
        big: true,
        title: 'Biglietto di San Valentino con i vostri nomi: Venezia',
        text: 'La freccia di Cupido scrive due nomi in oro, poi compaiono la data e la dedica che scegli tu. Un video con musica di 18 secondi. Due quadri a scelta: il Carnevale al tramonto o il ballo davanti all’antico portale. Pronto in 1–2 giorni; per il 14 febbraio consigliamo di ordinare entro il 12.',
        langs: 'Titolo in inglese',
        media: { file: 'valentine-venice', video: true, w: 600, h: 928 },
        alt: 'Biglietto di San Valentino animato: una coppia in costume di Carnevale sull’acqua a Venezia al tramonto, i nomi Sofia & Luca in oro',
        main: L('4648930465'),
        more: [],
      },
      {
        id: 'valentine-moto',
        big: true,
        title: 'Biglietto di San Valentino con i vostri nomi: due moto',
        text: 'Cupido vola lungo una via di sera con una scia di cuori rossi, e la sua freccia scrive i vostri nomi. Alla fine due moto stanno una accanto all’altra, proprio come voi due. Quadro e musica a scelta. Pronto in 1–2 giorni.',
        langs: 'Titolo in inglese',
        media: { file: 'valentine-moto', video: true, w: 720, h: 720 },
        alt: 'Biglietto di San Valentino animato: due moto in una via acciottolata di sera, cuori rossi e i nomi Anna & Marco in oro',
        main: L('4649038076'),
        more: [],
      },
      {
        id: 'qr',
        title: 'Biglietti di Natale musicali con QR',
        text: 'Il biglietto si stampa a casa e si firma. Chi lo riceve inquadra il QR con il telefono, e prende vita una piccola scena di Natale: neve, luci e musica. 4 design, 2 biglietti per set. L’animazione resta disponibile per almeno un anno.',
        langs: 'Italiano e tedesco · inglese',
        media: { file: 'qr-cards-set3', video: true, w: 540, h: 960 },
        alt: 'Set di biglietti di Natale musicali con un gatto e una civetta, sul telefono parte l’animazione',
        main: L('4606989851'),
        more: [{ label: 'EN', href: L('4607009768') }, { label: 'Tutti i 4 design', href: 'shop' }],
      },
      {
        id: 'kiki',
        title: 'Kiki, la capretta glamour del 2027',
        text: 'Per chi ama l’ironia. Due biglietti video per Natale e Capodanno: un brindisi accanto all’albero e i fuochi d’artificio. E un set di 7 buoni regalo video: red carpet, giornata alla spa, festa. Si inviano dal telefono con qualsiasi app di messaggi.',
        langs: 'Biglietti in inglese · buoni in italiano o in inglese',
        media: { file: 'kiki-cards', video: true, w: 540, h: 960 },
        alt: 'La capretta Kiki alza il calice accanto all’albero di Natale in un biglietto video',
        main: L('4617325012'),
        more: [{ label: 'Buoni IT', href: L('4617533640') }, { label: 'EN', href: L('4617531636') }],
      },
      {
        id: 'business',
        title: 'Buoni regalo per i tuoi clienti',
        text: 'Per saloni, studi e piccoli negozi. 3 set da 3 buoni da stampare: scorci d’Italia in stile pittura a olio e auguri per il nuovo anno, con lo spazio per il nome e il regalo. Utilizzabili per la tua attività.',
        langs: 'Italiano e tedesco · inglese',
        media: { file: 'shop-business-f1', video: false, w: 1000, h: 512 },
        alt: 'Buono regalo per attività: una piazza con fontana a Roma al tramonto, in stile pittura a olio',
        main: L('4609294561'),
        more: [{ label: 'EN', href: L('4609313340') }, { label: 'Tutti i 6 set', href: 'shop' }],
      },
      {
        id: 'name',
        title: 'Biglietto di Natale con qualsiasi nome',
        text: 'Una notte blu e un albero dorato, con sopra il nome che scegli tu. Ricevi un video di 15 secondi da inviare e un biglietto 5×7 da stampare. 7 lingue. Pronto entro 1 giorno dall’ordine.',
        langs: '7 lingue',
        media: { file: 'sofia-card', video: true, w: 540, h: 960 },
        alt: 'Biglietto di Natale blu notte con un albero dorato e il nome Sofia',
        main: L('4601829741'),
        more: [],
      },
      {
        id: 'cats',
        title: 'Gatti portafortuna per tutto l’anno',
        text: '21 gatti Maneki-neko in stile porcellana dipinta, in rosa e blu notte. E 19 gatti sotto le luci al neon della città, più un gatto portafortuna in regalo. Per la parete, la scrivania o un piccolo regalo.',
        langs: 'File subito dopo l’acquisto',
        media: { file: 'maneki-cats', video: true, w: 540, h: 540 },
        alt: 'Gatti Maneki-neko in stile porcellana dipinta, rosa e blu notte',
        main: L('4601742489'),
        more: [{ label: 'Gatti della città di notte', href: L('4601743909') }],
      },
      {
        id: 'advent',
        seasonal: 'Stagionale · torna a ottobre 2027',
        title: 'Calendari dell’Avvento',
        text: '24 scorci di Roma e Venezia a Natale in stile pittura a olio, e un calendario per bambini con disegni da colorare e giochi. Torneranno per il prossimo Natale. Vuoi un calendario tutto tuo, con le tue immagini o in versione video?',
        langs: '',
        media: { file: 'shop-advent-italy', video: false, w: 1200, h: 900 },
        alt: 'Calendario dell’Avvento «Advent in Italy»: biglietti con il Colosseo, piazza San Pietro, il ponte di Rialto e Trinità dei Monti a Natale',
        media2: { file: 'shop-kids-advent', w: 1200, h: 900, alt: 'Calendario dell’Avvento per bambini «Christmas Workshop» con disegni da colorare' },
        main: '',
        custom: 'Chiedi la tua versione',
        more: [],
      },
    ],
  },
  faq: {
    h2: 'Domande',
    items: [
      { q: 'Come ricevo i file?', a: 'Subito dopo il pagamento su Etsy. Li trovi nel tuo account Etsy, nella sezione «Acquisti e recensioni», pronti da scaricare. I biglietti con i nomi sono realizzati su ordinazione e arrivano in 1–2 giorni.' },
      { q: 'Posso stampare a casa?', a: 'Sì, i biglietti e i buoni da stampare sono pensati per una stampante di casa. Consigliamo un cartoncino opaco. I colori su carta possono essere leggermente diversi da quelli sullo schermo.' },
      { q: 'Sono creati con l’IA?', a: 'Sì, sono creati con strumenti di IA. Gli scorci d’Italia in stile pittura a olio nascono dalle nostre fotografie.' },
      { q: 'Come uso il codice sconto?', a: 'Aggiungi i prodotti al carrello su Etsy e inserisci NOVIRINKA25 al pagamento. Sconto del 25%, valido fino al 6 gennaio 2027.' },
      { q: 'C’è una versione nella mia lingua?', a: 'La maggior parte dei design è in inglese, italiano e tedesco, il biglietto con il nome in 7 lingue. Ti serve un’altra lingua? Scrivi a Novirinka.' },
    ],
  },
  final: {
    h2: 'La festa passa, il quadro creato con l’IA resta',
    text: 'Tutti gli acquisti su Etsy: pagamento sicuro e download immediato.',
    cta: 'Vai al negozio su Etsy',
  },
};
