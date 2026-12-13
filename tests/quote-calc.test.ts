// Прогон формулы по контрольным расчётам ТЗ (посчитаны вручную 09.12, ДО сборки).
// Запуск из папки site: node tests/quote-calc.test.ts
import { calcQuote, type QuoteInput } from '../src/lib/quote-calc.ts';

const site = (o: Partial<NonNullable<QuoteInput['site']>>): QuoteInput['site'] =>
  ({ type: 'landing', pages: 1, langs: 0, pics: 0, bot: false, urgent: false, care: false, ...o });

type Case = [string, QuoteInput, number | null, string?];
const cases: Case[] = [
  // ТЗ: контрольные 1–6
  ['1. Лендинг + язык + Telegram = 250', { site: site({ langs: 1, bot: true }) }, 250],
  ['2. Многостраничный 7 стр. + 5 картинок = 405', { site: site({ type: 'multi', pages: 7, pics: 5 }) }, 405],
  ['3. Сертификат + 2 варианта + язык = 55', { cert: { variants: 2, langs: 1 } }, 55],
  ['4. №2 + срочно = 506,25 → 506', { site: site({ type: 'multi', pages: 7, pics: 5, urgent: true }) }, 506],
  ['5. Лендинг + видео 30 с = 170, 2 строки', { site: site({}), video: { seconds: 30, wide: false } }, 170],
  ['6a. Многостраничный 16 стр. → «Напишите мне»', { site: site({ type: 'multi', pages: 16 }) }, null, 'over'],
  ['6b. Многостраничный 15 стр. = 740', { site: site({ type: 'multi', pages: 15 }) }, 740],
  // Крайние значения и шаг за ними
  ['Печать 10 макетов = 190', { print: { layouts: 10 } }, 190],
  ['Печать 11 макетов → «Напишите мне»', { print: { layouts: 11 } }, null, 'over'],
  ['Видео 60 с + 16:9 = 85', { video: { seconds: 60, wide: true } }, 85],
  ['Видео 75 с → «Напишите мне»', { video: { seconds: 75, wide: false } }, null, 'over'],
  ['Упаковка 10 сторон (9 доп.) = 355', { pack: { extra: 9 } }, 355],
  ['Упаковка 11 сторон → «Напишите мне»', { pack: { extra: 10 } }, null, 'over'],
  // Ноль и пустота, текст, минус, дробь
  ['Ничего не выбрано → пусто', {}, null, 'empty'],
  ['Страниц пусто → подсказка', { site: site({ type: 'multi', pages: '' }) }, null, 'invalid'],
  ['Страниц «abc» → подсказка', { site: site({ pages: 'abc' }) }, null, 'invalid'],
  ['Языков −1 → подсказка', { site: site({ langs: '-1' }) }, null, 'invalid'],
  ['Многостраничный 3 стр. (меньше 5) → подсказка', { site: site({ type: 'multi', pages: 3 }) }, null, 'invalid'],
  ['Макетов 2,5 → подсказка', { print: { layouts: '2.5' } }, null, 'invalid'],
  ['Макетов 0 → подсказка', { print: { layouts: 0 } }, null, 'invalid'],
  // По одному полю
  ['Визитка = 75', { site: site({ type: 'card' }) }, 75],
  ['Событие + срочно = 75', { site: site({ type: 'event', urgent: true }) }, 75],
  ['Портфолио + 10 картинок = 145', { site: site({ type: 'portfolio', pics: 10 }) }, 145],
  ['Бот отдельно = 85', { bot: true }, 85],
  ['Калькулятор + дашборд = 210', { calc: true, dash: true }, 210],
  ['Проверка ИИ + 2 страны = 189', { ai: { extra: 2 } }, 189],
  ['Полный текст = 40', { text: { full: true } }, 40],
  ['Короткий текст = 25', { text: { full: false } }, 25],
  ['Забота 29 €/мес в итог не входит', { site: site({ type: 'card', care: true }) }, 75],
];

let bad = 0;
for (const [name, input, want, wantState = 'ok'] of cases) {
  const r = calcQuote(input);
  const ok = r.total === want && r.state === wantState
    && (!Number.isNaN(r.total as number)) && (r.total === null || r.total >= 0);
  if (!ok) bad++;
  console.log(`${ok ? 'OK  ' : 'ЧИНИМ'} ${name}  → итог ${r.total ?? '—'}, ${r.state}${r.usd ? `, ≈ $${r.usd}` : ''}`);
}
const r5 = calcQuote({ site: site({}), video: { seconds: 30, wide: false } });
const two = r5.lines.length === 2 && r5.lines[0].amount === 125 && r5.lines[1].amount === 45;
console.log(`${two ? 'OK  ' : 'ЧИНИМ'} 5. разбивка: ${r5.lines.map((l) => `${l.id} ${l.amount}`).join(' + ')}`);
const rc = calcQuote({ site: site({ type: 'card', care: true }) });
console.log(`${rc.monthly === 29 ? 'OK  ' : 'ЧИНИМ'} забота: ${rc.monthly} €/мес отдельной строкой`);
if (!two || rc.monthly !== 29) bad++;
console.log(bad ? `\nНЕ СОШЛОСЬ: ${bad}` : `\nВсе ${cases.length + 2} проверок сошлись.`);
process.exit(bad ? 1 : 0);
