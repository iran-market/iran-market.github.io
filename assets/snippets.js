/* Ready-to-run code for one price or one file. Every sample here is run by hand against the live
   files before it is published. */

import { RAW } from './common.js';

/** Files whose `data` is an object of categories; in the others it is a plain list. */
const GROUPED = new Set(['latest.json', 'latest-toman.json']);

/** Code that reads one symbol's price from a file. */
export function priceSnippets(file, symbol) {
  const url = `${RAW}/${file}`;
  const grouped = GROUPED.has(file);
  return {
    js: `const url = '${url}';
const response = await fetch(url);
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);

const { data } = await response.json();
${grouped ? 'const rows = Object.values(data.categories).flat();\n' : ''}const item = ${grouped ? 'rows' : 'data'}.find((row) => row.symbol === '${symbol}');

console.log(item.price, item.currency, item.timestamp_tehran);`,

    python: `import requests

url = "${url}"
response = requests.get(url, timeout=20)
response.raise_for_status()

${grouped
    ? `categories = response.json()["data"]["categories"]
rows = [row for group in categories.values() for row in group]`
    : 'rows = response.json()["data"]'}
item = next(row for row in rows if row["symbol"] == "${symbol}")

print(item["price"], item["currency"], item["timestamp_tehran"])`,

    php: `<?php
$url = '${url}';
$payload = json_decode(file_get_contents($url), true);

$rows = ${grouped ? "array_merge(...array_values($payload['data']['categories']))" : "$payload['data']"};
$items = array_column($rows, null, 'symbol');
$item = $items['${symbol}'];

echo $item['price'], ' ', $item['currency'], ' ', $item['timestamp_tehran'];`,

    bash: `curl -fsS --compressed \\
  '${url}' |
  jq '${grouped ? '.data.categories[][]' : '.data[]'} | select(.symbol == "${symbol}")
    | {price, currency, timestamp_tehran}'`,
  };
}

/** Code that reads the last daily candles of a history file. */
export function historySnippets(symbol) {
  const url = `${RAW}/history/${symbol}.json`;
  return {
    js: `const url = '${url}';
const response = await fetch(url);
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);

const { data, meta } = await response.json();

for (const candle of data.slice(-7)) {
  console.log(candle.date_jalali, candle.close, meta.currency);
}`,

    python: `import requests

url = "${url}"
response = requests.get(url, timeout=30)
response.raise_for_status()

for candle in response.json()["data"][-7:]:
    print(candle["date_jalali"], candle["close"])`,

    php: `<?php
$url = '${url}';
$payload = json_decode(file_get_contents($url), true);

foreach (array_slice($payload['data'], -7) as $candle) {
    echo $candle['date_jalali'], ' ', $candle['close'], PHP_EOL;
}`,

    bash: `curl -fsS --compressed \\
  '${url}' |
  jq -r '.data[-7:][] | "\\(.date_jalali) \\(.close)"'`,
  };
}

/** Code that finds symbols: the free-market currencies that have a price now. */
export function symbolSnippets() {
  const url = `${RAW}/symbols.json`;
  return {
    js: `const url = '${url}';
const response = await fetch(url);
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);

const { data } = await response.json();
const currencies = data.filter((item) => item.category === 'currency' && item.has_latest);

for (const item of currencies.slice(0, 10)) {
  console.log(item.symbol, item.name_fa ?? '-');
}`,

    python: `import requests

url = "${url}"
response = requests.get(url, timeout=20)
response.raise_for_status()

for item in response.json()["data"]:
    if item["category"] == "currency" and item["has_latest"]:
        print(item["symbol"], item["name_fa"] or "-")`,

    php: `<?php
$url = '${url}';
$payload = json_decode(file_get_contents($url), true);

foreach ($payload['data'] as $item) {
    if ($item['category'] === 'currency' && $item['has_latest']) {
        echo $item['symbol'], ' ', $item['name_fa'] ?? '-', PHP_EOL;
    }
}`,

    bash: `curl -fsS --compressed \\
  '${url}' |
  jq -r '.data[] | select(.category == "currency" and .has_latest)
    | "\\(.symbol) \\(.name_fa // "-")"'`,
  };
}
