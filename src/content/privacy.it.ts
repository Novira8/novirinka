// Informativa sulla privacy — IT, перевод privacy.en.ts (18.12.2026). Юридически действует английский текст (как у RU).
// Документ: по правилу Браги — безлично / на «Lei», не на «tu». Термины — как в итальянских информативах (titolare, interessato, base giuridica).
// ⚠️ Проверить у юриста вместе с EN (бриф п. 5).
import type { privacy as EN } from './privacy.en';

export const privacy: typeof EN = {
  meta: {
    title: 'Informativa sulla privacy — Novirinka',
    description: 'Come il sito Novirinka tratta i dati inviati con il modulo di richiesta: quali, perché, dove, per quanto tempo e i diritti previsti dal GDPR.',
  },
  h1: 'Informativa sulla privacy',
  sub: 'Sito novirinka.com e relativo modulo di richiesta · ai sensi dell’art. 13 del Regolamento UE 2016/679 (GDPR) · ultimo aggiornamento: 11 dicembre 2026',
  note: 'Questa è una traduzione di cortesia. Fa fede il testo in inglese.',
  short: {
    h: 'In breve',
    items: [
      'Il sito non usa cookie, strumenti di analisi o tracciamento pubblicitario. Caratteri e immagini vengono caricati solo da questo sito.',
      'I dati vengono raccolti solo quando si invia il modulo di richiesta: nome, e-mail o Telegram, messaggio e calcolo.',
      'La richiesta arriva in una chat privata di Telegram e nella casella di posta di Novirinka. Viene usata solo per rispondere.',
      'In qualsiasi momento è possibile chiedere di vedere, correggere o cancellare i propri dati.',
    ],
  },
  sections: [
    {
      h: 'Titolare del trattamento',
      p: ['Iryna Novorodovska (Novirinka), Italia.', 'E-mail: magic@novirinka.com · Telegram: @Novirinka'],
    },
    {
      h: 'Quali dati trattiamo',
      list: [
        'Ciò che viene scritto nel modulo di richiesta: nome, indirizzo e-mail o nome utente Telegram, messaggio (facoltativo) e il calcolo scelto nel calcolatore dei prezzi.',
        'Data e ora della richiesta e lingua della pagina.',
        'L’indirizzo IP, come per qualsiasi sito web: i servizi di hosting lo ricevono per mostrare le pagine e proteggerle. Il sistema che riceve il modulo ne conserva solo un codice non reversibile (hash), per 10 minuti, per bloccare gli invii massivi. L’indirizzo in sé non viene conservato.',
      ],
      p: ['Il sito non chiede numero di telefono, indirizzo di casa o dati di pagamento. Non usa cookie né strumenti di analisi. Il pulsante «Ferma le animazioni» ricorda la scelta nel browser dell’utente (archiviazione locale); questa impostazione non lascia mai il dispositivo.'],
    },
    {
      h: 'Finalità e base giuridica',
      list: [
        'Rispondere alla richiesta e preparare un’offerta: misure precontrattuali adottate su richiesta dell’interessato (art. 6, par. 1, lett. b GDPR).',
        'Adempiere agli obblighi di legge, ad esempio fiscali, se la richiesta diventa un ordine (art. 6, par. 1, lett. c GDPR).',
        'Proteggere il modulo da spam e invii massivi: legittimo interesse (art. 6, par. 1, lett. f GDPR).',
      ],
    },
    {
      h: 'Il conferimento dei dati è obbligatorio?',
      p: ['No. Senza un nome e un recapito, però, non è possibile rispondere alla richiesta. È sempre possibile scrivere direttamente su Telegram a @Novirinka o a magic@novirinka.com, senza usare il modulo.'],
    },
    {
      h: 'Decisioni automatizzate',
      p: ['Il calcolatore mostra solo un prezzo indicativo. Non prende decisioni sull’interessato e non effettua profilazione (art. 22 GDPR). Il prezzo esatto viene concordato da persone, per iscritto.'],
    },
    {
      h: 'Dove vanno i dati',
      list: [
        'Hosting del sito: GitHub Pages, GitHub, Inc. (Stati Uniti). Riceve l’indirizzo IP per mostrare le pagine.',
        'Ricezione del modulo: Cloudflare Workers, Cloudflare, Inc. (Stati Uniti), con server in molti Paesi, anche nell’UE.',
        'Telegram: la richiesta arriva in una chat privata di Telegram a cui ha accesso solo il titolare. Telegram Messenger Inc. ha sede fuori dallo Spazio economico europeo e tratta i messaggi come titolare autonomo, secondo la propria informativa; il suo rappresentante nell’UE è l’European Data Protection Office (EDPO), Bruxelles.',
        'E-mail: una copia della richiesta arriva a magic@novirinka.com; Cloudflare la inoltra alla casella del titolare presso Google (Google LLC, Stati Uniti).',
      ],
      p: ['I trasferimenti di dati verso GitHub, Cloudflare e Google negli Stati Uniti si basano sull’EU-U.S. Data Privacy Framework, a cui queste società aderiscono. I dati non vengono venduti né ceduti a nessuno per finalità di marketing.'],
    },
    {
      h: 'Per quanto tempo li conserviamo',
      list: [
        'Il sistema che riceve il modulo non conserva le richieste consegnate: le inoltra e le dimentica.',
        'Se una richiesta non può essere consegnata (per esempio, Telegram non risponde), viene conservata nell’archivio di Cloudflare per un massimo di 7 giorni, così da non andare persa. Viene cancellata appena letta e comunque automaticamente dopo 7 giorni.',
        'Le richieste nella chat di Telegram e nella casella di posta sono conservate per il tempo necessario a rispondere e non oltre 12 mesi dall’ultimo contatto, salvo termini più lunghi previsti dalla legge (ad esempio, per la documentazione fiscale).',
      ],
    },
    {
      h: 'Diritti dell’interessato',
      p: [
        'In qualsiasi momento è possibile chiedere l’accesso ai propri dati, la rettifica o la cancellazione, la limitazione del trattamento e la portabilità dei dati, e opporsi al trattamento (artt. 15–22 GDPR). Basta scrivere a magic@novirinka.com o su Telegram a @Novirinka. La risposta arriva entro un mese.',
        'È inoltre possibile proporre reclamo al Garante per la protezione dei dati personali: www.garanteprivacy.it.',
      ],
    },
    {
      h: 'Aggiornamenti',
      p: ['Questa informativa può essere aggiornata. La data dell’ultima versione è indicata in alto.'],
    },
  ],
  back: 'Torna al calcolatore dei prezzi',
};
