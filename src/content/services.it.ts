// Pagina Servizi — testi IT (18.12.2026, 👑 Ирина: на «tu»). Перевод-адаптация RU/EN (services.ru.ts / services.en.ts).
// Правила: живой итальянский, без «Я» в начале фраз; цены — те же, что в EN/RU (меняются во всех трёх файлах).
import type { services as EN } from './services.en';

const N = ' '; // неразрывный пробел: «da 125 €» не рвётся на две строки
const p = (x: number) => `da${N}${x}${N}€`;

export const services: typeof EN = {
  meta: {
    // ≤60 / ≤160 знаков, цифры в начале (GEO)
    // 18.12 (проверка шаг 5): в заголовке для Google «piccole imprese» — так ищут чаще; в тексте страниц — «attività»
    title: 'Siti web, bot e grafica per piccole imprese — Novirinka',
    description:
      'Siti web da 75 €, pronti in 1–7 giorni. Bot Telegram da 85 €, video per prodotti da 30 €. Prezzi chiari e un calcolatore. Iryna Novorodovska, Italia.',
    // ДАТА ЦЕН — менять ВРУЧНУЮ вместе с ценами (и в services.en.ts / services.ru.ts)
    updated: { iso: '2026-12-14', text: 'Prezzi aggiornati al 14 dicembre 2026' },
  },
  rail: [
    { id: 'top', label: 'Servizi' },
    { id: 'you', label: 'Ti ritrovi?' },
    { id: 'why', label: 'Perché Novirinka' },
    { id: 'prices', label: 'Prezzi' },
    { id: 'work', label: 'Lavori' },
    { id: 'faq', label: 'Domande' },
    { id: 'your-price', label: 'Il tuo prezzo' },
  ],
  hero: {
    h1: 'I clienti non ti trovano online? Facciamo in modo che ti trovino.',
    lead: "Un sito semplice e bello per la tua attività: i tuoi servizi, i tuoi prezzi e un pulsante per contattarti. Se vuoi, anche un assistente su Telegram che risponde ai clienti mentre hai da fare.",
    lead2: 'Design, sito e testi: tutto da un’unica persona. Una persona, una conversazione, un prezzo.',
    cta: 'Quanto costa il mio sito?',
    reply: 'Risposta entro un giorno, dalle 8:00 alle 21:00 (ora italiana).',
    byline: 'Iryna Novorodovska · siti per piccole attività e per chi sta iniziando · Abruzzo, Italia',
  },
  you: {
    h2: 'Ti ritrovi in queste situazioni?',
    items: [
      { q: 'Ogni giorno mi chiedono le stesse cose: prezzi, orari, dove mi trovo.', a: "Prezzi, orari e indirizzo sono su un'unica pagina chiara, così le persone trovano la risposta prima ancora di chiedere. Un assistente su Telegram risponde alle domande più frequenti a qualsiasi ora." },
      { q: 'Ho solo Instagram, e lì i nuovi clienti non mi trovano.', a: 'Un sito si vede su Google, e le chat di IA come ChatGPT possono leggerlo. La pagina è scritta per rispondere a ciò che cercano i tuoi clienti.' },
      { q: 'Ho provato a fare un sito per conto mio e ho lasciato perdere. Troppi pulsanti.', a: 'Non devi premere nessun pulsante. Raccontami la tua attività, e il sito viene realizzato per te. Poi potrai cambiare prezzi, foto e testi in autonomia, con una guida semplice. Oppure mandi le modifiche, e vengono fatte per te.' },
      { q: 'Non so quanto costa un sito, e mi imbarazza chiederlo.', a: 'Tutti i prezzi sono su questa pagina. Il calcolatore ti mostra il tuo prezzo in un minuto, prima ancora di scrivermi.' },
      { q: 'I miei post sono ogni volta diversi. Nessuno riconosce la mia attività.', a: 'Lo stesso stile per tutta la tua attività: colori, caratteri e modelli per i post. Ogni post si riconosce subito come tuo.' },
      { q: 'Quando ho tanto lavoro, perdo i messaggi.', a: 'Le richieste dal sito arrivano sul tuo Telegram e via email entro un minuto, con nome e contatto. Non si perde niente.' },
    ],
  },
  why: {
    h2: 'Perché Novirinka',
    items: [
      { t: '1–7 giorni', d: 'Dal sito vetrina di una pagina in 1–2 giorni al sito con più pagine.' },
      { t: 'Prezzo fisso', d: 'Conosci il prezzo prima di iniziare. Nessuna sorpresa alla fine.' },
      { t: 'Più lingue', d: 'Il tuo sito può parlare la lingua dei tuoi clienti, qualunque essa sia.' },
      { t: 'I dati restano tuoi', d: 'Il sito non passa i dati dei visitatori a Google o ad altre aziende. Lo chiede la normativa europea sulla privacy (GDPR).' },
      { t: 'Chiaro per Google e per l’IA', d: 'Testi scritti perché Google e gli assistenti IA come ChatGPT, Gemini e Perplexity possano leggerli: fatti chiari, domande e risposte.' },
      { t: 'Provato sul campo', d: 'Ogni strumento viene provato prima su un’attività vera: il negozio Novirinka su Etsy.' },
    ],
  },
  prices: {
    h2: 'Prezzi',
    intro: 'Prezzi chiari, a partire dalla versione più semplice. Il calcolatore somma ciò che scegli e mostra il totale.',
    cta: 'Calcola il mio prezzo',
    groups: [
      {
        name: 'Siti web',
        rows: [
          { name: 'Sito vetrina di una pagina', price: p(75), hint: 'Una pagina: chi sei, cosa offri, come contattarti. Pronto in 1–2 giorni.' },
          { name: 'Sito per la tua attività', price: p(125), hint: 'Una pagina lunga: servizi, prezzi, foto, domande e risposte. Pronto in 3–5 giorni.' },
          { name: 'Sito con più pagine', price: p(290), hint: '5 pagine incluse. Pronto in 5–7 giorni.' },
        ],
        sub: {
          name: 'Su misura per il tuo tipo di attività',
          rows: [
            { name: 'Pagina per un evento', price: p(60) },
            { name: 'Sito portfolio', price: p(95) },
            { name: 'Pagina di prenotazione: i clienti scelgono l’orario online', price: p(125) },
            { name: 'Vetrina per artigiani e venditori', price: p(125) },
            { name: 'Pagina per un B&B o una casa vacanze', price: p(125) },
          ],
        },
        addons: {
          name: 'Extra',
          rows: [
            { name: 'Pagina in più', price: `+45${N}€` },
            { name: 'Lingua in più', price: `+40${N}€` },
          ],
        },
        note: 'Ogni sito include: funziona bene sul telefono, un pulsante per contattarti, testi scritti per Google e per l’IA, 3 immagini nel tuo stile, 2 giri di modifiche, 14 giorni di correzioni gratuite dopo la pubblicazione. Il dominio (l’indirizzo del sito) e l’hosting si pagano a parte, di solito 10–20 € all’anno.',
      },
      {
        name: 'Calcolatori e dashboard',
        rows: [
          { name: 'Calcolatore di prezzo per il tuo sito', price: p(95), hint: 'I clienti vedono da soli il proprio prezzo.' },
          { name: 'Dashboard dalla tua tabella', price: p(115), hint: 'La tua tabella di vendite o ordini in grafici chiari.' },
        ],
      },
      {
        name: 'Bot Telegram e visibilità nell’IA',
        rows: [
          { name: 'Assistente su Telegram (bot)', price: p(85) },
          { name: 'Verifica della visibilità nell’IA', price: p(109), hint: 'ChatGPT, Gemini e Perplexity nominano la tua attività? Report e testi migliorati.' },
        ],
      },
      {
        name: 'Grafica e stampa',
        rows: [
          { name: 'Video per un prodotto', price: p(30) },
          { name: 'Design di un buono regalo', price: p(25) },
          { name: 'Packaging / etichetta', price: p(85) },
          { name: 'Biglietto, biglietto da visita, volantino', price: p(19) },
          { name: 'Testo per una pagina', price: `${p(40)} (breve 25${N}€)` },
        ],
      },
      {
        name: 'Dopo la pubblicazione',
        rows: [
          { name: 'Manutenzione del sito', price: `29${N}€ al mese o 20${N}€ all’ora` },
        ],
        note: 'Nei primi 14 giorni dopo la pubblicazione, le piccole modifiche sono gratuite.',
      },
    ],
  },
  faq: {
    h2: 'Domande e risposte',
    items: [
      { q: 'Perché mi serve un sito?', a: 'Perché le persone cercano le attività su Google e, sempre più spesso, lo chiedono agli assistenti IA come ChatGPT, Gemini e Perplexity. Lì Instagram da solo non si vede. Un sito è la tua pagina: i tuoi prezzi, il tuo indirizzo e un pulsante per contattarti. È aperto giorno e notte.' },
      { q: 'Devo pagare il sito ogni anno?', a: 'Sì, una piccola cifra: per il dominio (per esempio tuonome.it) e per lo spazio dove il sito vive online. Di solito da 10–20 € all’anno. La cifra esatta si concorda prima di iniziare.' },
      { q: 'Quanto tempo ci vuole?', a: 'Da 1 a 7 giorni dal momento in cui è tutto pronto: testi, prezzi, foto. La data si concorda prima di iniziare.' },
      { q: 'Cosa devo darti?', a: 'Raccontami la tua attività: cosa offri, quanto costa, come contattarti. Le foto aiutano, ma se non ne hai di belle, le immagini si possono creare nel tuo stile.' },
      { q: 'E se non mi piace?', a: 'Prima di costruire il sito vedi una bozza e dici cosa cambiare. Due giri di modifiche sono inclusi, e le piccole correzioni dopo la pubblicazione sono gratuite per 14 giorni.' },
      { q: 'Il sito sarà mio?', a: 'Sì. Il dominio è registrato a tuo nome e ricevi tutti i file. Non dipendi da nessuno.' },
      { q: 'ChatGPT consiglierà la mia attività?', a: 'Nessuno può prometterlo. Gli assistenti IA scelgono da soli. Aiuta un sito facile da leggere per loro: fatti chiari, prezzi, domande e risposte. La verifica della visibilità nell’IA mostra com’era prima e com’è dopo.' },
      { q: 'Lavori anche con clienti fuori dall’Italia?', a: 'Sì. Tutto il lavoro si svolge online, ovunque tu sia. Tutto si concorda per iscritto, via messaggio o email, così non si perde niente.' },
      { q: 'Come si paga?', a: 'Con PayPal, in euro. Prima di iniziare si concordano per iscritto il lavoro incluso, il prezzo e la data. Paghi il 60% prima dell’inizio e il 40% quando il sito è pronto come concordato. La richiesta di pagamento PayPal arriva via email. Puoi pagare con PayPal o con qualsiasi carta bancaria.' },
    ],
  },
  final: {
    h2: 'Scopri il tuo prezzo in un minuto',
    text: 'Scegli ciò che ti serve, e il calcolatore mostra subito prezzo e data. Senza fretta: niente telefonate e nessuna pressione. Le domande sono sempre benvenute: ogni passo viene spiegato con calma, e insieme troviamo la soluzione giusta per la tua attività.',
    cta: 'Calcola il mio prezzo',
    reply: 'Risposta entro un giorno, dalle 8:00 alle 21:00 (ora italiana).',
  },
};
