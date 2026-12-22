/* What both pages use: data access, formatting, theme, copy buttons, code colours. */

export const RAW = 'https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data';
const SITE = new URL('..', import.meta.url);

// Raw GitHub first, which keeps the JSON traffic off GitHub Pages. The other two carry the same
// files, for visitors who cannot reach it.
const ROOTS = [
  RAW,
  new URL('data', SITE).href,
  'https://cdn.jsdelivr.net/gh/iran-market/iran-market.github.io@main/data',
];

export async function getJson(file) {
  let failure;
  for (const root of ROOTS) {
    try {
      const response = await fetch(`${root}/${file}`, { signal: AbortSignal.timeout?.(15_000) });
      if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      failure = error;
    }
  }
  throw failure;
}

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** An element with properties (or attributes) and children; text is never parsed as HTML. */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (name === 'class') node.className = value;
    else if (name in node) node[name] = value;
    else node.setAttribute(name, value === true ? '' : value);
  }
  node.append(...children.flat().filter((child) => child != null && child !== false));
  return node;
}

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `${new URL('assets/icons.svg', SITE).pathname}#icon-${name}`);
  svg.append(use);
  return svg;
}

// ---- Numbers and times ---------------------------------------------------------------------

const wide = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 });
const fine = new Intl.NumberFormat('fa-IR', { maximumSignificantDigits: 6 });

export function number(value) {
  if (!Number.isFinite(value)) return '—';
  return (Math.abs(value) >= 1000 || Number.isInteger(value) ? wide : fine).format(value);
}

const CURRENCIES = {
  IRT: 'تومان', IRR: 'ریال', USD: 'دلار', POINTS: 'واحد',
  // World commodities in the currency of their own market.
  CNY: 'یوان', EUR: 'یورو', GBP: 'پوند', INR: 'روپیهٔ هند', MYR: 'رینگیت',
  CAD: 'دلار کانادا', AUD: 'دلار استرالیا', NOK: 'کرون نروژ', BRL: 'رئال برزیل',
};
// The American futures of these, and rubber, are quoted in cents; the files say USD.
const IN_CENTS = /^COMMODIT(?:Y|IES)_(?:US_)?(?:CORN|COTTON|FEED_CATTLE|LIVE_CATTLE|OATS|ORANGE_JUICE|RUBBER|SOYBEAN_OIL|SOYBEANS|COFFEE(?:_C)?|SUGAR(?:_NO11)?|WHEAT)$/;

/** What an item is priced in, in Persian. */
export const currencyName = ({ symbol, currency }) =>
  IN_CENTS.test(symbol) ? 'سنت' : CURRENCIES[currency] ?? currency ?? '';

const fullTime = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tehran' });
const shortDate = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeZone: 'Asia/Tehran' });
export const formatTime = (value) => fullTime.format(new Date(value));

/** Older than this, ago() gives the date itself. */
export const AGO_DAYS = 30;

export function ago(value, now = Date.now()) {
  const minutes = Math.floor((now - new Date(value).getTime()) / 60_000);
  if (minutes < 1) return 'همین حالا';
  if (minutes < 60) return `${wide.format(minutes)} دقیقه پیش`;
  if (minutes < 24 * 60) return `${wide.format(Math.floor(minutes / 60))} ساعت پیش`;
  if (minutes < AGO_DAYS * 24 * 60) return `${wide.format(Math.floor(minutes / 1440))} روز پیش`;
  return shortDate.format(new Date(value));
}

// ---- Theme, toast, copy --------------------------------------------------------------------

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
}

export function recall(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setupTheme() {
  const button = $('#theme');
  const root = document.documentElement;
  const label = () => {
    const light = root.dataset.theme === 'light';
    button.replaceChildren(icon(light ? 'moon' : 'sun'));
    button.setAttribute('aria-label', light ? 'حالت تاریک' : 'حالت روشن');
    button.title = light ? 'حالت تاریک' : 'حالت روشن';
  };
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    remember('theme', root.dataset.theme);
    label();
  });
  label();
}

let toastTimer;
export function toast(message) {
  const node = $('#toast');
  // A modal dialog covers everything outside it.
  ($('dialog[open]') ?? document.body).append(node);
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), 1800);
}

export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('کپی شد');
  } catch {
    toast('مرورگر اجازهٔ کپی نداد؛ متن را دستی انتخاب کنید');
  }
}

// ---- Code samples --------------------------------------------------------------------------

export const LANGUAGES = { js: 'JavaScript', python: 'Python', php: 'PHP', bash: 'cURL' };

const STRING = String.raw`("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + '`(?:\\\\.|[^`\\\\])*`)';
const SHELL_STRING = String.raw`("(?:\\.|[^"\\])*"|'[^']*')`;
const SLASH_COMMENT = String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/)`;
const HASH_COMMENT = String.raw`(#[^\n]*)`;
const COMMENT = { js: SLASH_COMMENT, php: SLASH_COMMENT, python: HASH_COMMENT, bash: HASH_COMMENT, json: '(\\/\\/[^\\n]*)' };
const WORD = String.raw`([A-Za-z_$][\w$-]*)`;
const NUMBER = String.raw`(\d[\d_]*(?:\.\d+)?)`;
const KEYWORDS = {
  js: 'const let await async function return if else for of new throw try catch null true false import from export interface type',
  php: 'function return if else foreach as null true false new echo use',
  python: 'import from as for in if else def return with next print None True False not and or',
  bash: 'curl jq select',
  json: 'true false null',
};

/** Colours strings, comments, keywords and numbers in the text of a <code> element. */
export function highlight(code, language) {
  const text = code.textContent;
  const keywords = new Set((KEYWORDS[language] ?? '').split(' '));
  const tokens = new RegExp([language === 'bash' ? SHELL_STRING : STRING, COMMENT[language] ?? SLASH_COMMENT, WORD, NUMBER].join('|'), 'g');
  const nodes = [];
  let end = 0;
  for (const match of text.matchAll(tokens)) {
    const [token, string, comment, word] = match;
    if (word && !keywords.has(word)) continue;
    const kind = string ? 'string' : comment ? 'comment' : word ? 'keyword' : 'number';
    nodes.push(text.slice(end, match.index), el('span', { class: `c-${kind}` }, token));
    end = match.index + token.length;
  }
  code.replaceChildren(...nodes, text.slice(end));
}

/**
 * Code in several languages behind tabs. `blocks` maps a language to its text. A language picked
 * in one sample is shown in every sample that has it, now and on the next visit.
 */
export function codeTabs(blocks) {
  const languages = Object.keys(blocks);
  const saved = recall('language');
  const code = el('code');
  const buttons = languages.map((language) => el(
    'button',
    { type: 'button', onclick: () => pick(language) },
    LANGUAGES[language] ?? language,
  ));
  let current;
  function select(language) {
    current = language;
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(languages[index] === language)));
    code.textContent = blocks[language];
    highlight(code, language);
  }
  function pick(language) {
    remember('language', language);
    const top = () => buttons[0].getBoundingClientRect().top;
    const before = top();
    for (const sample of $$('.code')) sample.showLanguage?.(language);
    // Samples above this one may have grown or shrunk; keep it where it was.
    window.scrollBy({ top: top() - before, behavior: 'instant' });
  }
  select(languages.includes(saved) ? saved : languages[0]);
  const root = el(
    'div',
    { class: 'code' },
    el(
      'div',
      { class: 'code-head' },
      el('div', { class: 'code-tabs', role: 'group', 'aria-label': 'زبان نمونه‌کد' }, buttons),
      el('button', { type: 'button', class: 'code-copy', 'aria-label': 'کپی کد', onclick: () => copy(blocks[current]) }, icon('copy'), el('span', {}, 'کپی کد')),
    ),
    el('pre', { tabIndex: 0 }, code),
  );
  root.showLanguage = (language) => {
    if (languages.includes(language)) select(language);
  };
  return root;
}

/** What every page needs once: the theme button and the elements with a `data-copy` text. */
export function setupPage() {
  setupTheme();
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy]');
    if (button) copy(button.dataset.copy);
  });
}
