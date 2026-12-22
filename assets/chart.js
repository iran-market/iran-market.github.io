/* The daily price chart: one line, drawn as SVG, with a crosshair for mouse, touch and keyboard. */

import { currencyName, el, number } from './common.js';

const NS = 'http://www.w3.org/2000/svg';
const HEIGHT = 340;
const TOP = 14;
const BOTTOM = 30;
const LEFT = 6;
const MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const ruler = document.createElement('canvas').getContext('2d');
const plainNumber = new Intl.NumberFormat('fa-IR', { useGrouping: false });
const compact = new Intl.NumberFormat('fa-IR', { notation: 'compact', maximumSignificantDigits: 4 });

function svg(tag, attributes = {}, text) {
  const node = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (text != null) node.textContent = text;
  return node;
}

/** Round values inside [min, max] for the grid lines. */
function ticks(min, max, log) {
  if (log && max / min > 5) {
    const first = Math.floor(Math.log10(min));
    const powers = Array.from({ length: Math.ceil(Math.log10(max)) - first + 1 }, (_, index) => 10 ** (first + index));
    const inside = (steps) => powers.flatMap((power) => steps.map((step) => step * power)).filter((value) => value >= min && value <= max);
    // The more decades there are, the fewer lines each of them gets.
    return [[1, 2, 5], [1, 3], [1]].map(inside).find((values) => values.length <= 6) ?? inside([1]);
  }
  const values = [];
  const rough = (max - min) / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((factor) => factor * power).find((size) => size >= rough);
  for (let value = Math.ceil(min / step) * step; value <= max; value += step) values.push(Number(value.toPrecision(12)));
  return values;
}

// The mark keeps «۳۰۰ هزار» in reading order although the drawing runs left to right.
const tickLabel = (value) => (Math.abs(value) >= 100_000 ? `\u200f${compact.format(value)}` : number(value));

/** The first candle of each Jalali month, year or few years, whichever leaves room for labels. */
function timeTicks(points, x, width) {
  const months = [];
  let last = '';
  for (const point of points) {
    const [year, month] = point.date_jalali.split('/').map(Number);
    const key = `${year}/${month}`;
    if (key !== last && last) months.push({ year, month, at: x(point) });
    last = key;
  }
  const room = Math.max(2, Math.floor(width / 84));
  const years = months.filter((tick) => tick.month === 1);
  if (months.length <= room * 3 || years.length < 2) {
    const every = [1, 2, 3, 6].find((size) => months.length / size <= room) ?? 12;
    return months
      .filter((tick) => (tick.month - 1) % every === 0)
      .map((tick) => ({ at: tick.at, label: tick.month === 1 ? plainNumber.format(tick.year) : MONTHS[tick.month - 1] }));
  }
  const every = Math.ceil(years.length / room);
  return years
    .filter((tick) => tick.year % every === 0)
    .map((tick) => ({ at: tick.at, label: plainNumber.format(tick.year) }));
}

/**
 * Draws into `host` and returns `{ draw }`. `draw(points, { currency, log, name })` takes candles
 * ordered by time, each with `t`, `t_tehran`, `close` and `date_jalali`.
 */
export function createChart(host) {
  const tooltip = el('div', { class: 'chart-tip', hidden: true });
  const live = el('p', { class: 'sr-only', 'aria-live': 'polite' });
  let view = null;
  let active = -1;

  function draw(points, options) {
    view = null;
    active = -1;
    tooltip.hidden = true;
    const data = points.filter((point) => Number.isFinite(point.close) && (!options.log || point.close > 0));
    if (data.length < 2) {
      host.replaceChildren(el('p', { class: 'empty' }, 'برای این بازه دادهٔ کافی نیست.'));
      return;
    }
    const width = Math.max(280, host.clientWidth);
    const values = data.map((point) => point.close);
    let min = Math.min(...values);
    let max = Math.max(...values);
    const pad = (max - min) * 0.06 || Math.abs(max) * 0.01 || 1;
    if (options.log) {
      min /= 1.04;
      max *= 1.04;
    } else {
      min -= min >= 0 && min < pad ? min : pad;
      max += pad;
    }
    const scale = options.log ? Math.log : (value) => value;
    const yTicks = ticks(min, max, options.log);
    ruler.font = `12px ${getComputedStyle(host).fontFamily}`;
    const right = 20 + 1.1 * Math.max(...yTicks.map((value) => ruler.measureText(tickLabel(value)).width));
    const plotWidth = width - LEFT - right;
    const plotHeight = HEIGHT - TOP - BOTTOM;
    const start = Date.parse(data[0].t);
    const span = Date.parse(data.at(-1).t) - start;
    const x = (point) => LEFT + ((Date.parse(point.t) - start) / span) * plotWidth;
    const y = (value) => TOP + ((scale(max) - scale(value)) / (scale(max) - scale(min))) * plotHeight;

    const chart = svg('svg', { viewBox: `0 0 ${width} ${HEIGHT}`, width, height: HEIGHT, class: 'chart-svg' });
    for (const value of yTicks) {
      chart.append(
        svg('line', { x1: LEFT, x2: LEFT + plotWidth, y1: y(value), y2: y(value), class: 'chart-grid' }),
        svg('text', { x: LEFT + plotWidth + 10, y: y(value) + 4, class: 'chart-label' }, tickLabel(value)),
      );
    }
    for (const tick of timeTicks(data, x, plotWidth)) {
      // A label at either end would be cut off.
      if (tick.at < LEFT + 24 || tick.at > LEFT + plotWidth - 16) continue;
      chart.append(svg('text', { x: tick.at, y: HEIGHT - 8, class: 'chart-label', 'text-anchor': 'middle' }, tick.label));
    }

    // At most the lowest and highest close of each pixel column, in time order.
    const columns = new Map();
    data.forEach((point, index) => {
      const column = Math.round(x(point));
      const kept = columns.get(column);
      if (!kept) columns.set(column, { low: index, high: index });
      else if (point.close < data[kept.low].close) kept.low = index;
      else if (point.close > data[kept.high].close) kept.high = index;
    });
    const drawn = [...new Set([0, ...[...columns.values()].flatMap(({ low, high }) => [low, high]), data.length - 1])]
      .sort((a, b) => a - b);
    const path = drawn.map((index) => `${x(data[index]).toFixed(1)},${y(data[index].close).toFixed(1)}`).join('L');
    const bottom = TOP + plotHeight;
    const lastPoint = data.at(-1);
    chart.append(
      svg('path', { d: `M${path}L${LEFT + plotWidth},${bottom}L${LEFT},${bottom}Z`, class: 'chart-area' }),
      svg('path', { d: `M${path}`, class: 'chart-line' }),
      svg('circle', { cx: x(lastPoint), cy: y(lastPoint.close), r: 4.5, class: 'chart-dot' }),
    );
    const hair = svg('line', { y1: TOP, y2: bottom, class: 'chart-hair', visibility: 'hidden' });
    const dot = svg('circle', { r: 5, class: 'chart-dot', visibility: 'hidden' });
    chart.append(hair, dot);

    const unit = currencyName(options.currency);
    host.setAttribute('aria-label', `نمودار قیمت ${options.name} از ${data[0].date_jalali} تا ${lastPoint.date_jalali}؛ آخرین قیمت ${number(lastPoint.close)} ${unit}. با کلیدهای چپ و راست روزها را مرور کنید.`);
    host.replaceChildren(chart, tooltip, live);
    view = { data, x, y, hair, dot, width, unit, positions: data.map(x) };
  }

  function show(index, speak = false) {
    if (!view) return;
    active = Math.max(0, Math.min(view.data.length - 1, index));
    const point = view.data[active];
    const at = view.positions[active];
    const height = view.y(point.close);
    view.hair.setAttribute('x1', at);
    view.hair.setAttribute('x2', at);
    view.dot.setAttribute('cx', at);
    view.dot.setAttribute('cy', height);
    view.hair.setAttribute('visibility', 'visible');
    view.dot.setAttribute('visibility', 'visible');
    tooltip.replaceChildren(
      el('strong', {}, `${number(point.close)} ${view.unit}`),
      el('span', {}, plainDate(point.date_jalali), ' (', el('bdi', { dir: 'ltr' }, point.t_tehran.slice(0, 10)), ')'),
    );
    tooltip.hidden = false;
    // Beside the crosshair, on the side with room.
    const box = tooltip.offsetWidth;
    tooltip.style.left = `${at + 14 + box > view.width ? Math.max(0, at - 14 - box) : at + 14}px`;
    tooltip.style.top = `${Math.max(0, Math.min(HEIGHT - 90, height - 64))}px`;
    if (speak) live.textContent = `${plainDate(point.date_jalali)}: ${number(point.close)} ${view.unit}`;
  }

  function hide() {
    active = -1;
    tooltip.hidden = true;
    view?.hair.setAttribute('visibility', 'hidden');
    view?.dot.setAttribute('visibility', 'hidden');
  }

  function nearest(event) {
    const target = event.clientX - host.getBoundingClientRect().left;
    let low = 0;
    let high = view.positions.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (view.positions[middle] < target) low = middle;
      else high = middle;
    }
    return target - view.positions[low] < view.positions[high] - target ? low : high;
  }

  host.addEventListener('pointermove', (event) => view && show(nearest(event)));
  host.addEventListener('pointerdown', (event) => view && show(nearest(event)));
  host.addEventListener('pointerleave', hide);
  host.addEventListener('blur', hide);
  host.addEventListener('keydown', (event) => {
    if (!view) return;
    const from = active < 0 ? view.data.length - 1 : active;
    const step = event.shiftKey ? 30 : 1;
    const next = { ArrowLeft: from - step, ArrowRight: from + step, Home: 0, End: view.data.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(next, true);
  });

  return { draw };
}

/** 1405/10/01 as «۱ دی ۱۴۰۵». */
export function plainDate(jalali) {
  const [year, month, day] = jalali.split('/').map(Number);
  return `${plainNumber.format(day)} ${MONTHS[month - 1]} ${plainNumber.format(year)}`;
}
