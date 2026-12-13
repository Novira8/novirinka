// ЦЕНЫ КАЛЬКУЛЯТОРА — единственное место, где их менять.
// Страница цен Services берёт тексты из services.*.ts — при смене цены поправить и там.
// Ставка-основа 20 €/час: доплата = часы × 20.

export const TARIFFS = {
  site: {
    // вид сайта: база €, страниц входит, срок в днях
    types: {
      card:      { base: 75,  pages: 1, days: [1, 2] },
      event:     { base: 60,  pages: 1, days: [1, 2] },
      portfolio: { base: 95,  pages: 1, days: [3, 5] },
      landing:   { base: 125, pages: 1, days: [3, 5] },
      booking:   { base: 125, pages: 1, days: [3, 5] },
      shop:      { base: 125, pages: 1, days: [3, 5] },
      bnb:       { base: 125, pages: 1, days: [3, 5] },
      multi:     { base: 290, pages: 5, days: [5, 7] },
    },
    page: 45,          // ещё страница
    lang: 40,          // ещё язык
    bot: 85,           // помощник в Telegram
    pics: 25,          // картинки в вашем стиле: 3 входят, +25 € за каждые 5
    picsStep: 5,
    urgent: 0.25,      // срочно за 2 дня +25 % — только для сайтов
    urgentDays: 2,
    care: 29,          // забота о сайте, € в месяц — в итог не входит
    maxPages: 15,      // больше → «Напишите мне»
    maxLangs: 5,
    maxPics: 30,
  },
  calc: { base: 95 },
  dash: { base: 115 },
  bot:  { base: 86 },
  ai:   { base: 109, extra: 40, maxExtra: 5 },          // 3 ИИ, Италия + США; ещё страна/язык +40
  video: { base: 30, per15: 15, wide: 10, maxSec: 60 },  // до 15 с, 9:16; +15 за каждые 15 с; +10 формат 16:9
  cert: { base: 25, variant: 10, lang: 10, maxTotal: 10, maxLangs: 5 },
  pack: { base: 85, extra: 30, maxTotal: 10 },           // +30 сторона / вариант
  print: { base: 19, per: 19, max: 10, days: [1, 2] },   // 19 € за макет
  text: { short: 25, full: 40 },                          // перевод НЕ считаем: «напишите мне»
} as const;

// «≈ $» — курс ЕЦБ, вписан вручную, обновлять 1-го числа. Счёт PayPal всегда в €.
export const USD = { rate: 1.082, date: '2026-12-11' } as const;
