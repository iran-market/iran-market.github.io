/* The home page: price board, price table, one price's details, history chart, code samples. */

import { $, $$, AGO_DAYS, RAW, ago, codeTabs, copy, currencyName, el, formatTime, getJson, highlight, icon, number, setupPage } from './common.js';
import { createChart, plainDate } from './chart.js';
import { historySnippets, priceSnippets, symbolSnippets } from './snippets.js';

const POPULAR = ['USD_IRR_FREE', 'EUR_IRR_FREE', 'GBP_IRR_FREE', 'GOLD_18K_IRR', 'COIN_EMAMI_IRR', 'USDT_IRR'];
const GROUPS = {
  all: null,
  currency: ['currency'],
  gold: ['gold', 'coin', 'precious_metal'],
  crypto: ['crypto'],
  commodity: ['commodity'],
  energy: ['energy'],
  index: ['index'],
  other: ['other'],
};
const CATEGORY_NAMES = {
  currency: 'ارز', gold: 'طلا', coin: 'سکه', precious_metal: 'فلز گران‌بها', crypto: 'رمزارز',
  commodity: 'کالا و فلز', energy: 'انرژی', index: 'شاخص و جفت‌ارز', other: 'سایر',
};
const SOURCE_NAMES = {
  tgju: 'TGJU', nobitex: 'نوبیتکس', wallex: 'والکس', bitpin: 'بیت‌پین', bonbast: 'بن‌بست', alanchand: 'الان‌چند',
  talair: 'tala.ir', binance: 'بایننس', livedata: 'LiveData.ir', goldapps: 'پلتفرم‌های آنلاین طلا', iranmarket: 'Iran Market',
  coinlore: 'CoinLore', worldrates: 'نرخ روز جهانی',
};
const PAGE = 40;
const HALF_HOUR = 30 * 60_000;
// Raw GitHub caches a file for five minutes, so a new snapshot is looked for a bit later.
const CACHE_MARGIN = 6 * 60_000;

const params = new URLSearchParams(location.search);
const state = {
  rows: [],
  bySymbol: new Map(),
  history: new Map(),
  symbols: null,
  group: GROUPS[params.get('c')] !== undefined ? params.get('c') : 'all',
  query: params.get('q') ?? '',
  show: 'fresh',
  sort: 'default',
  unit: 'toman',
  limit: PAGE,
  publishedAt: null, // the popular prices
  snapshotAt: null, // every other row
  reloadAt: 0,
};

/** Keeps the address in step with the page, so that a search or a price can be shared. */
function remember(name, value) {
  if (value) params.set(name, value);
  else params.delete(name);
  const query = params.toString();
  window.history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
}

// ---- Values --------------------------------------------------------------------------------

const RIAL_FIELDS = ['price', 'bid', 'ask', 'open', 'high', 'low', 'prev_close', 'change'];

/** The row as latest.json has it (rial) or as latest-toman.json has it, by the unit picked. */
function inUnit(row) {
  if (state.unit === 'toman' || row.currency !== 'IRT') return row;
  const rial = { ...row, currency: 'IRR' };
  for (const field of RIAL_FIELDS) if (rial[field] != null) rial[field] = Number((rial[field] * 10).toPrecision(15));
  return rial;
}

const hasName = (row) => Boolean(row.name_fa && row.name_fa !== row.symbol);
const title = (row) => (hasName(row) ? row.name_fa : row.name_en || row.symbol);

/** Folds spelling differences: Arabic letters, digits, half-spaces and letter case. */
function fold(text) {
  return text
    .toLowerCase()
    .replaceAll('ي', 'ی').replaceAll('ك', 'ک').replaceAll('ۀ', 'ه').replaceAll('ٔ', '').replaceAll('آ', 'ا')
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replaceAll('\u200c', '');
}

function change(row) {
  const value = row.change_pct;
  if (value == null) return el('span', { class: 'change flat' }, '—');
  const direction = value > 0 ? 'up' : value < 0 ? 'down' : 'flat';
  const word = { up: 'افزایش', down: 'کاهش', flat: 'بدون تغییر' }[direction];
  return el(
    'span',
    { class: `change ${direction}` },
    direction !== 'flat' && icon(direction),
    el('span', { class: 'sr-only' }, word),
    ` ${number(Math.abs(value))}٪`,
  );
}

function when(value) {
  return el('time', { dateTime: value, title: formatTime(value) }, ago(value));
}

// ---- Board ---------------------------------------------------------------------------------

function renderBoard(rows) {
  for (const row of rows) {
    const item = $(`#board [data-symbol="${row.symbol}"]`);
    if (!item) continue;
    $('.board-price', item).textContent = number(row.price);
    $('.board-change', item).replaceChildren(change(row));
    item.classList.toggle('is-stale', row.stale);
  }
}

function renderFreshness() {
  if (!state.publishedAt) return;
  const next = (Math.floor(state.publishedAt / HALF_HOUR) + 1) * HALF_HOUR;
  const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' });
  const late = Date.now() > next + 20 * 60_000;
  $('#freshness').textContent = `آخرین انتشار: ${ago(state.publishedAt)}${late ? '' : `؛ انتشار بعدی حدود ساعت ${clock.format(next)}`}`;
  $('#board-time').textContent = `به تومان، ساعت ${clock.format(state.publishedAt)} تهران`;
}

// ---- Table ---------------------------------------------------------------------------------

/** Well-known prices first: the popular six, then the ones with a history file, then the named. */
function rank(row) {
  const popular = POPULAR.indexOf(row.symbol);
  if (popular >= 0) return popular;
  const history = state.history.get(row.symbol)?.rank;
  if (history !== undefined) return 100 + history;
  return hasName(row) ? 1000 : 2000;
}

const SORTS = {
  default: (a, b) => a.rank - b.rank || title(a.row).localeCompare(title(b.row), 'fa'),
  up: (a, b) => b.row.change_pct - a.row.change_pct,
  down: (a, b) => a.row.change_pct - b.row.change_pct,
  recent: (a, b) => Date.parse(b.row.timestamp) - Date.parse(a.row.timestamp),
};

function matching() {
  const words = fold(state.query).split(/\s+/).filter(Boolean);
  const categories = GROUPS[state.group];
  return state.rows.filter((row) => {
    if (categories && !categories.includes(row.category)) return false;
    if (!words.length) return true;
    row.text ??= fold(`${row.symbol} ${row.symbol.replaceAll('_', ' ')} ${row.name_fa ?? ''} ${row.name_en ?? ''}`);
    return words.every((word) => row.text.includes(word));
  });
}

function visible(rows) {
  if (state.show === 'symbols') return rows;
  return rows.filter((row) => row.price != null && (state.show === 'all' || !row.stale));
}

function tableRow(original) {
  const row = inUnit(original);
  const priced = row.price != null;
  const open = el('button', { type: 'button', class: 'row-open' }, title(row));
  const line = el(
    'tr',
    { class: row.stale ? 'is-stale' : null },
    el('td', { class: 'cell-name' }, open, el('code', {}, row.symbol)),
    el('td', { class: 'cell-price' }, priced ? [number(row.price), ' ', el('small', {}, currencyName(row))] : 'بدون قیمت'),
    el('td', { class: 'cell-change' }, priced && change(row)),
    el('td', { class: 'cell-range' }, priced && `${number(row.low)} تا ${number(row.high)}`),
    el('td', { class: 'cell-time' }, priced && [when(row.timestamp), row.stale && el('span', { class: 'tag' }, 'قدیمی')]),
    el('td', { class: 'cell-source' }, SOURCE_NAMES[row.source] ?? row.source ?? ''),
  );
  line.addEventListener('click', () => {
    if (!String(getSelection())) openDetails(original);
  });
  return line;
}

function renderTable() {
  const found = matching();
  const shown = visible(found);
  // A spike is flagged as doubtful: it does not lead the biggest moves.
  const doubtful = (row) => (row.quality?.includes('spike') || row.price == null ? 1 : 0);
  const sorted = shown
    .map((row) => ({ row, rank: rank(row) }))
    .sort((a, b) => (state.sort === 'default' ? 0 : doubtful(a.row) - doubtful(b.row)) || SORTS[state.sort](a, b));
  const hidden = found.length - shown.length;
  const body = $('#rows');
  if (sorted.length) {
    body.replaceChildren(...sorted.slice(0, state.limit).map(({ row }) => tableRow(row)));
  } else {
    const message = hidden
      ? [`قیمت تازه‌ای پیدا نشد، ولی ${number(hidden)} قیمت قدیمی هست. `, el('button', { type: 'button', class: 'link', onclick: showOld }, 'نشان بده')]
      : 'چیزی پیدا نشد. نام فارسی، نام انگلیسی یا شناسه را امتحان کنید؛ مثلاً «درهم» یا AED.';
    body.replaceChildren(el('tr', { class: 'row-empty' }, el('td', { colSpan: 6 }, message)));
  }
  const kind = { fresh: 'قیمت تازه', all: 'قیمت', symbols: 'شناسه' }[state.show];
  $('#count').textContent = `${number(sorted.length)} ${kind}${state.show === 'fresh' && hidden && sorted.length ? `؛ ${number(hidden)} قیمت قدیمی نشان داده نشده است` : ''}`;
  $('#more').hidden = sorted.length <= state.limit;
}

function showOld() {
  state.show = 'all';
  $('#show').value = 'all';
  renderTable();
}

function pressGroup() {
  for (const button of $$('#groups button')) button.setAttribute('aria-pressed', String(button.dataset.group === state.group));
}

async function setShow(value) {
  state.show = value;
  state.limit = PAGE;
  if (value === 'symbols' && !state.symbols) {
    try {
      state.symbols = (await getJson('symbols.json')).data.filter((item) => !state.bySymbol.has(item.symbol));
      state.rows.push(...state.symbols);
    } catch (error) {
      console.error('symbols.json', error);
      $('#count').textContent = 'فهرست شناسه‌ها دریافت نشد؛ کمی بعد دوباره امتحان کنید.';
      return;
    }
  }
  renderTable();
}

// ---- One price -----------------------------------------------------------------------------

const QUALITY = {
  spike: 'این قیمت پرش غیرعادی دارد و ممکن است اشتباه منبع باشد.',
  ohlc_inconsistent: 'بیشترین و کمترین قیمت این نماد در منبع با هم نمی‌خوانند.',
};

function facts(row) {
  const unit = currencyName(row);
  const exact = formatTime(row.timestamp);
  const recent = Date.now() - Date.parse(row.timestamp) < AGO_DAYS * 86_400_000;
  const list = [
    ['زمان قیمت', recent ? [when(row.timestamp), ` (${exact})`] : exact],
    ['آخرین بررسی', when(row.checked_at)],
    ['قیمت روز قبل', `${number(row.prev_close)} ${unit}`],
    ['منبع', SOURCE_NAMES[row.source] ?? row.source],
    ['دسته', CATEGORY_NAMES[row.category] ?? row.category],
  ];
  return el('dl', { class: 'facts' }, list.map(([name, value]) => el('div', {}, el('dt', {}, name), el('dd', {}, value))));
}

function dayRange(row) {
  if (!(row.high > row.low)) return null;
  const share = Math.max(0, Math.min(1, (row.price - row.low) / (row.high - row.low)));
  return el(
    'div',
    { class: 'day-range' },
    el('span', {}, 'کمترین ', el('b', {}, number(row.low))),
    el('span', { class: 'day-track', style: `--at: ${(share * 100).toFixed(1)}%` }),
    el('span', {}, 'بیشترین ', el('b', {}, number(row.high))),
  );
}

function staleNote(row) {
  if (!row.stale) return null;
  const published = POPULAR.includes(row.symbol) ? state.publishedAt : state.snapshotAt;
  const unreachable = published - Date.parse(row.checked_at) > 15 * 60_000;
  return el('p', { class: 'note' }, unreachable
    ? 'منبع این قیمت فعلاً در دسترس نیست و آخرین قیمت دریافت‌شده نشان داده می‌شود.'
    : 'این قیمت مدت زیادی است در منبع عوض نشده است.');
}

function openDetails(original) {
  const row = inUnit(original);
  const { text, ...record } = row;
  const dialog = $('#details');
  const history = state.history.get(row.symbol);
  const json = el('code', {}, JSON.stringify(record, null, 2));
  highlight(json, 'json');
  const file = state.unit === 'rial' ? 'latest.json' : POPULAR.includes(row.symbol) ? 'popular.json' : 'latest-toman.json';
  const priced = row.price != null;
  $('#details-body').replaceChildren(...[
    el('h2', { id: 'details-title' }, title(row)),
    el('button', { type: 'button', class: 'symbol-copy', onclick: () => copy(row.symbol), title: 'کپی شناسه' }, el('code', {}, row.symbol), icon('copy')),
    priced
      ? el('p', { class: 'details-price' }, el('strong', {}, number(row.price)), ` ${currencyName(row)} `, change(row))
      : el('p', { class: 'note' }, 'این شناسه الان قیمت ندارد و در فایل‌های قیمت نیست.'),
    priced && dayRange(row),
    priced && staleNote(row),
    ...(row.quality ?? []).filter((flag) => QUALITY[flag]).map((flag) => el('p', { class: 'note' }, QUALITY[flag])),
    priced && facts(row),
    history && el(
      'p',
      { class: 'details-links' },
      el('button', { type: 'button', class: 'button', onclick: () => { dialog.close(); chartFor(row.symbol, true); } }, icon('chart'), 'نمودار تاریخچه'),
      el('a', { class: 'button', href: `${RAW}/history/${row.symbol}.json` }, icon('file-json'), 'فایل تاریخچه'),
    ),
    priced && el('h3', {}, 'کد گرفتن این قیمت'),
    priced && codeTabs(priceSnippets(file, row.symbol)),
    el('details', { class: 'record' }, el('summary', {}, priced ? `این ردیف در ${file}` : 'این ردیف در symbols.json'), el('pre', { dir: 'ltr', tabIndex: 0 }, json)),
  ].filter(Boolean));
  remember('s', row.symbol);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

// ---- Chart ---------------------------------------------------------------------------------

const chart = { symbol: 'USD_IRR_FREE', days: 365, log: false, candles: [], unit: '', wanted: null };
let plot;

function chartRange() {
  if (chart.days === 'all') return chart.candles;
  const from = Date.now() - chart.days * 86_400_000;
  return chart.candles.filter((candle) => Date.parse(candle.t) >= from);
}

function renderChart() {
  const points = chartRange();
  const name = $('#chart-symbol').selectedOptions[0]?.textContent ?? chart.symbol;
  plot.draw(points, { unit: chart.unit, log: chart.log, name });
  const summary = $('#chart-summary');
  if (points.length < 2) {
    summary.replaceChildren();
    return;
  }
  const last = points.at(-1);
  const low = points.reduce((a, b) => (b.low < a.low ? b : a));
  const high = points.reduce((a, b) => (b.high > a.high ? b : a));
  const moved = points[0].close > 0 ? ((last.close - points[0].close) / points[0].close) * 100 : null;
  const item = (label, value, detail) => el('div', {}, el('dt', {}, label), el('dd', {}, value, detail && el('small', {}, detail)));
  summary.replaceChildren(
    item('آخرین', `${number(last.close)} ${chart.unit}`, plainDate(last.date_jalali)),
    item('تغییر در این بازه', change({ change_pct: moved == null ? null : Math.round(moved * 100) / 100 })),
    item('کمترین', number(low.low), plainDate(low.date_jalali)),
    item('بیشترین', number(high.high), plainDate(high.date_jalali)),
  );
  $('#chart-table').replaceChildren(...points.slice(-15).reverse().map((candle) => el(
    'tr',
    {},
    el('td', {}, plainDate(candle.date_jalali)),
    ...['open', 'high', 'low', 'close'].map((field) => el('td', {}, number(candle[field]))),
  )));
}

async function loadChart(symbol) {
  chart.symbol = symbol;
  chart.wanted = symbol;
  const host = $('#chart');
  host.setAttribute('aria-busy', 'true');
  $('#chart-json').href = `${RAW}/history/${symbol}.json`;
  try {
    const payload = await getJson(`history/${symbol}.json`);
    // Another symbol may have been picked meanwhile.
    if (chart.wanted !== symbol) return;
    chart.candles = payload.data;
    chart.unit = currencyName({ symbol, currency: payload.meta.currency });
    renderChart();
  } catch (error) {
    if (chart.wanted !== symbol) return;
    console.error('history', error);
    host.replaceChildren(el('p', { class: 'empty' }, 'تاریخچه دریافت نشد؛ کمی بعد دوباره امتحان کنید.'));
  } finally {
    if (chart.wanted === symbol) host.removeAttribute('aria-busy');
  }
}

function chartFor(symbol, scroll = false) {
  $('#chart-symbol').value = symbol;
  remember('h', symbol === 'USD_IRR_FREE' ? null : symbol);
  if (scroll) $('#history').scrollIntoView();
  return loadChart(symbol);
}

function downloadCsv() {
  if (!chart.candles.length) return;
  const lines = chart.candles.map((candle) => [
    candle.t_tehran.slice(0, 10), candle.date_jalali, candle.open, candle.high, candle.low, candle.close,
  ].join(','));
  // The byte order mark makes Excel read the file as UTF-8.
  const blob = new Blob(['\ufeffdate,date_jalali,open,high,low,close\r\n', lines.join('\r\n'), '\r\n'], { type: 'text/csv' });
  const link = el('a', { href: URL.createObjectURL(blob), download: `${chart.symbol}-daily.csv` });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

async function loadHistoryIndex() {
  const { data } = await getJson('history/index.json');
  data.forEach((entry, index) => state.history.set(entry.symbol, { ...entry, rank: index }));
  const select = $('#chart-symbol');
  const groups = new Map();
  for (const entry of data) {
    if (!groups.has(entry.category)) groups.set(entry.category, el('optgroup', { label: CATEGORY_NAMES[entry.category] ?? entry.category }));
    groups.get(entry.category).append(el('option', { value: entry.symbol }, entry.name_fa ?? entry.name_en ?? entry.symbol));
  }
  select.replaceChildren(...groups.values());
  const wanted = params.get('h');
  select.value = state.history.has(wanted) ? wanted : chart.symbol;
  chart.symbol = select.value;
  $('#history-count').textContent = number(data.length);
}

// ---- Files ---------------------------------------------------------------------------------

const FILE_SNIPPETS = {
  'popular.json': () => priceSnippets('popular.json', 'USD_IRR_FREE'),
  'latest-toman.json': () => priceSnippets('latest-toman.json', 'AED_IRR_FREE'),
  'latest.json': () => priceSnippets('latest.json', 'AED_IRR_FREE'),
  'history/USD_IRR_FREE.json': () => historySnippets('USD_IRR_FREE'),
  'symbols.json': () => symbolSnippets(),
};

function renderFile() {
  const file = $('#files input:checked').value;
  $('#file-code').replaceChildren(codeTabs(FILE_SNIPPETS[file]()));
}

// ---- Loading -------------------------------------------------------------------------------

async function loadPrices() {
  state.reloadAt = Date.now() + CACHE_MARGIN;
  try {
    const popular = await getJson('popular.json');
    state.publishedAt = Date.parse(popular.meta.published_at);
    renderBoard(popular.data);
    renderFreshness();
    const snapshot = await getJson('latest-toman.json');
    state.snapshotAt = Date.parse(snapshot.meta.published_at);
    state.rows = Object.values(snapshot.data.categories).flat();
    // The two files are cached apart, so just after a publish one of them can be the older one:
    // the popular prices are the newer file's, on the board and in the table alike.
    if (state.snapshotAt > state.publishedAt) {
      state.publishedAt = state.snapshotAt;
      renderBoard(state.rows.filter((row) => POPULAR.includes(row.symbol)));
      renderFreshness();
    } else if (state.snapshotAt < state.publishedAt) {
      const newer = new Map(popular.data.map((row) => [row.symbol, row]));
      state.rows = state.rows.map((row) => newer.get(row.symbol) ?? row);
    }
    state.bySymbol = new Map(state.rows.map((row) => [row.symbol, row]));
    if (state.symbols) state.rows.push(...state.symbols.filter((item) => !state.bySymbol.has(item.symbol)));
    renderTable();
    const next = (Math.floor(state.publishedAt / HALF_HOUR) + 1) * HALF_HOUR + CACHE_MARGIN;
    state.reloadAt = Math.max(state.reloadAt, next);
  } catch (error) {
    console.error('prices', error);
    if (!state.publishedAt) $('#freshness').textContent = 'قیمت‌ها دریافت نشد؛ اتصال خود را بررسی کنید.';
    if (!state.rows.length) {
      $('#rows').replaceChildren(el('tr', { class: 'row-empty' }, el('td', { colSpan: 6 },
        'قیمت‌ها دریافت نشد. ', el('button', { type: 'button', class: 'link', onclick: loadPrices }, 'دوباره امتحان کن'))));
      $('#count').textContent = '';
    }
  }
}

function tick() {
  if (document.hidden) return;
  renderFreshness();
  if (Date.now() > state.reloadAt) loadPrices();
}

function bind() {
  const search = $('#search');
  search.value = state.query;
  search.addEventListener('input', () => {
    state.query = search.value;
    state.limit = PAGE;
    remember('q', state.query.trim());
    renderTable();
  });
  $('#groups').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    state.group = button.dataset.group;
    state.limit = PAGE;
    remember('c', state.group === 'all' ? null : state.group);
    pressGroup();
    renderTable();
  });
  $('#show').addEventListener('change', (event) => setShow(event.target.value));
  $('#sort').addEventListener('change', (event) => {
    state.sort = event.target.value;
    state.limit = PAGE;
    renderTable();
  });
  $('#units').addEventListener('change', (event) => {
    state.unit = event.target.value;
    renderTable();
  });
  $('#more').addEventListener('click', () => {
    state.limit += PAGE;
    renderTable();
  });
  $('#board').addEventListener('click', (event) => {
    const row = state.bySymbol.get(event.target.closest('[data-symbol]')?.dataset.symbol);
    if (row) openDetails(row);
  });

  const dialog = $('#details');
  dialog.addEventListener('close', () => remember('s', null));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('.dialog-close')) dialog.close();
  });

  $('#chart-symbol').addEventListener('change', (event) => chartFor(event.target.value));
  $('#chart-range').addEventListener('change', (event) => {
    chart.days = event.target.value === 'all' ? 'all' : Number(event.target.value);
    renderChart();
  });
  $('#chart-log').addEventListener('change', (event) => {
    chart.log = event.target.checked;
    renderChart();
  });
  $('#chart-csv').addEventListener('click', downloadCsv);
  $('#files').addEventListener('change', renderFile);

  let width = 0;
  new ResizeObserver(([entry]) => {
    if (Math.abs(entry.contentRect.width - width) < 2) return;
    width = entry.contentRect.width;
    if (chart.candles.length) renderChart();
  }).observe($('#chart'));
  document.addEventListener('visibilitychange', tick);
  setInterval(tick, 60_000);
}

setupPage();
plot = createChart($('#chart'));
pressGroup();
bind();
renderFile();

const indexed = loadHistoryIndex().catch((error) => console.error('history index', error));
const priced = loadPrices();
Promise.all([indexed, priced]).then(() => {
  // The index orders the table and says which prices have a chart.
  if (state.rows.length) renderTable();
  const row = state.bySymbol.get(params.get('s'));
  if (row) openDetails(row);
});

// The history file is the largest one: it is read once the chart is near the screen.
new IntersectionObserver((entries, observer) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  observer.disconnect();
  indexed.then(() => loadChart(chart.symbol));
}, { rootMargin: '400px' }).observe($('#history'));
