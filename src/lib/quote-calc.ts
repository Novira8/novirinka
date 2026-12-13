// Формула калькулятора Get a quote.
// итог = Σ строк; строка сайта = (база + доплаты) × (срочно ? 1,25 : 1); округление до целого евро.
// Забота о сайте (€/мес) — отдельно, в итог не входит. За границей — вместо суммы «Напишите мне».
// Неверный ввод (пусто, дробь, минус, текст) — подсказка, а не 0 €, NaN или минус.
// Чистая функция: её же проверяет tests/quote-calc.test.ts, её же повторит воркер (recalcTotal).
import { TARIFFS as T, USD } from '../content/tariffs.ts';

export type SiteType = keyof typeof T.site.types;
export type ServiceId = 'site' | 'calc' | 'dash' | 'bot' | 'ai' | 'video' | 'cert' | 'pack' | 'print' | 'text';
export const SERVICE_IDS: ServiceId[] = ['site', 'calc', 'dash', 'bot', 'ai', 'video', 'cert', 'pack', 'print', 'text'];

// Значения полей приходят как есть (число или строка из поля ввода) — проверяем сами.
type N = number | string;
export interface QuoteInput {
  site?: { type: SiteType; pages: N; langs: N; pics: N; bot: boolean; urgent: boolean; care: boolean };
  calc?: boolean;
  dash?: boolean;
  bot?: boolean;
  ai?: { extra: N };
  video?: { seconds: N; wide: boolean };   // seconds: 15 | 30 | 45 | 60, больше 60 → «Напишите мне»
  cert?: { variants: N; langs: N };        // доп. варианты и доп. языки
  pack?: { extra: N };                     // доп. стороны / варианты
  print?: { layouts: N };                  // всего макетов
  text?: { full: boolean };                 // перевод не считаем
}

// Строка расчёта. key — для подписи на экране (тексты в quote.*.ts), qty — сколько штук.
export interface Part { key: string; qty?: number; amount: number }
export type LineState = 'ok' | 'over' | 'invalid';
export interface Line {
  id: ServiceId;
  state: LineState;
  parts: Part[];
  amount: number | null;                         // null — суммы нет (over / invalid)
  days?: readonly [number, number];
  invalid?: { field: string; min: number; max: number };
}
export interface Result {
  lines: Line[];
  total: number | null;     // null — нет суммы: что-то за границей или ввод неверный
  usd: number | null;
  monthly: number;          // забота о сайте, € в месяц (0 — не выбрана)
  hosting: boolean;         // показать строку «адрес и хостинг»
  state: 'empty' | LineState;
}

// Целое число в [min, max]? Иначе: больше max (и целое) → 'over', всё прочее → 'invalid'.
function whole(v: N, min: number, max: number): { n: number; st: LineState } {
  const s = typeof v === 'number' ? String(v) : String(v ?? '').trim();
  if (!/^\d+$/.test(s)) return { n: NaN, st: 'invalid' };
  const n = Number(s);
  if (n < min) return { n, st: 'invalid' };
  if (n > max) return { n, st: 'over' };
  return { n, st: 'ok' };
}

export function calcQuote(q: QuoteInput): Result {
  const lines: Line[] = [];
  let monthly = 0;

  // проверяет поле; при ошибке строка получает состояние и сумма пропадает
  const field = (line: Line, name: string, v: N, min: number, max: number) => {
    const r = whole(v, min, max);
    if (r.st !== 'ok' && line.state === 'ok') {
      line.state = r.st;
      if (r.st === 'invalid') line.invalid = { field: name, min, max };
    }
    return r.n;
  };
  const finish = (line: Line) => {
    line.amount = line.state === 'ok' ? Math.round(line.parts.reduce((s, p) => s + p.amount, 0)) : null;
    lines.push(line);
  };

  if (q.site) {
    const s = q.site, t = T.site.types[s.type];
    const L: Line = { id: 'site', state: 'ok', parts: [{ key: `site.${s.type}`, amount: t.base }], amount: null, days: t.days };
    const pages = field(L, 'pages', s.pages, t.pages, T.site.maxPages);
    const langs = field(L, 'langs', s.langs, 0, T.site.maxLangs);
    const pics = field(L, 'pics', s.pics, 0, T.site.maxPics);
    if (L.state === 'ok' && pics % T.site.picsStep !== 0) { L.state = 'invalid'; L.invalid = { field: 'pics', min: 0, max: T.site.maxPics }; }
    if (L.state === 'ok') {
      if (pages > t.pages) L.parts.push({ key: 'site.pages', qty: pages - t.pages, amount: (pages - t.pages) * T.site.page });
      if (langs > 0) L.parts.push({ key: 'site.langs', qty: langs, amount: langs * T.site.lang });
      if (pics > 0) L.parts.push({ key: 'site.pics', qty: pics, amount: (pics / T.site.picsStep) * T.site.pics });
      if (s.bot) L.parts.push({ key: 'site.bot', amount: T.site.bot });
      if (s.urgent) {
        const sub = L.parts.reduce((a, p) => a + p.amount, 0);
        L.parts.push({ key: 'site.urgent', amount: sub * T.site.urgent });
        L.days = [T.site.urgentDays, T.site.urgentDays];
      }
    }
    if (s.care) monthly += T.site.care;
    finish(L);
  }

  for (const id of ['calc', 'dash', 'bot'] as const) {
    if (q[id]) finish({ id, state: 'ok', parts: [{ key: id, amount: T[id].base }], amount: null });
  }

  if (q.ai) {
    const L: Line = { id: 'ai', state: 'ok', parts: [{ key: 'ai', amount: T.ai.base }], amount: null };
    const n = field(L, 'extra', q.ai.extra, 0, T.ai.maxExtra);
    if (L.state === 'ok' && n > 0) L.parts.push({ key: 'ai.extra', qty: n, amount: n * T.ai.extra });
    finish(L);
  }

  if (q.video) {
    const L: Line = { id: 'video', state: 'ok', parts: [{ key: 'video', amount: T.video.base }], amount: null };
    const sec = field(L, 'seconds', q.video.seconds, 15, T.video.maxSec);
    if (L.state === 'ok' && sec % 15 !== 0) { L.state = 'invalid'; L.invalid = { field: 'seconds', min: 15, max: T.video.maxSec }; }
    if (L.state === 'ok') {
      const steps = sec / 15 - 1;
      if (steps > 0) L.parts.push({ key: 'video.len', qty: sec, amount: steps * T.video.per15 });
      if (q.video.wide) L.parts.push({ key: 'video.wide', amount: T.video.wide });
    }
    finish(L);
  }

  if (q.cert) {
    const L: Line = { id: 'cert', state: 'ok', parts: [{ key: 'cert', amount: T.cert.base }], amount: null };
    const v = field(L, 'variants', q.cert.variants, 0, T.cert.maxTotal - 1);
    const l = field(L, 'langs', q.cert.langs, 0, T.cert.maxLangs);
    if (L.state === 'ok') {
      if (v > 0) L.parts.push({ key: 'cert.variants', qty: v, amount: v * T.cert.variant });
      if (l > 0) L.parts.push({ key: 'cert.langs', qty: l, amount: l * T.cert.lang });
    }
    finish(L);
  }

  if (q.pack) {
    const L: Line = { id: 'pack', state: 'ok', parts: [{ key: 'pack', amount: T.pack.base }], amount: null };
    const n = field(L, 'extra', q.pack.extra, 0, T.pack.maxTotal - 1);
    if (L.state === 'ok' && n > 0) L.parts.push({ key: 'pack.extra', qty: n, amount: n * T.pack.extra });
    finish(L);
  }

  if (q.print) {
    const L: Line = { id: 'print', state: 'ok', parts: [], amount: null, days: T.print.days };
    const n = field(L, 'layouts', q.print.layouts, 1, T.print.max);
    if (L.state === 'ok') {
      L.parts.push({ key: 'print', amount: T.print.base });
      if (n > 1) L.parts.push({ key: 'print.extra', qty: n - 1, amount: (n - 1) * T.print.per });
    }
    finish(L);
  }

  if (q.text) {
    const L: Line = { id: 'text', state: 'ok', parts: [{ key: q.text.full ? 'text.full' : 'text.short', amount: q.text.full ? T.text.full : T.text.short }], amount: null };
    finish(L);
  }

  const state: Result['state'] = !lines.length ? 'empty'
    : lines.some((l) => l.state === 'invalid') ? 'invalid'
    : lines.some((l) => l.state === 'over') ? 'over' : 'ok';
  const total = state === 'ok' ? lines.reduce((s, l) => s + (l.amount ?? 0), 0) : null;
  return { lines, total, usd: total === null ? null : Math.round(total * USD.rate), monthly, hosting: !!q.site, state };
}
