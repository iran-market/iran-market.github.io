<div align="center">
  <img src="assets/favicon.png" width="76" height="69" alt="Iran Market Data">
  <h1 dir="rtl">API رایگان قیمت دلار، طلا، سکه و بازار ایران</h1>
  <p dir="rtl">قیمت روز و تاریخچهٔ روزانه در فایل‌های JSON؛ هر ۳۰ دقیقه، بدون ثبت‌نام و بدون کلید</p>
  <p>
    <a href="https://iran-market.github.io/"><strong>سایت و جدول قیمت‌ها</strong></a>
    ·
    <a href="https://iran-market.github.io/docs/"><strong>مستندات</strong></a>
    ·
    <a href="SYMBOLS.md"><strong>فهرست نمادها</strong></a>
    ·
    <a href="#english"><strong>English</strong></a>
  </p>
</div>

<p dir="rtl" align="right">
دلار آزاد، یورو، طلا، سکه، تتر، رمزارز، شاخص کل بورس، نفت، فلزات و غلات: بیش از هزار قیمت و ۱۲۹ تاریخچهٔ روزانه، برای سایت، ربات، اپلیکیشن، داشبورد یا پژوهش. فایل را بخوانید و استفاده کنید.
</p>

<h2 dir="rtl" align="right">شروع سریع</h2>

```js
const url = 'https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json';
const response = await fetch(url);
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const { data } = await response.json();
const item = data.find((row) => row.symbol === 'USD_IRR_FREE');

console.log(item.price, item.currency, item.timestamp_tehran);
```

```python
import requests

url = "https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json"
response = requests.get(url, timeout=20)
response.raise_for_status()

rows = response.json()["data"]
item = next(row for row in rows if row["symbol"] == "USD_IRR_FREE")

print(item["price"], item["currency"], item["timestamp_tehran"])
```

<p dir="rtl" align="right">
نمونه‌کد PHP، وردپرس، گوگل‌شیت، pandas و نگه داشتن قیمت‌ها در سرور در <a href="https://iran-market.github.io/docs/#samples">مستندات</a> است. کد آمادهٔ هر نماد را هم می‌توانید از <a href="https://iran-market.github.io/#prices">جدول قیمت‌ها</a> بردارید.
</p>

<h2 dir="rtl" align="right">فایل‌ها</h2>

<table dir="rtl" align="right">
  <thead><tr><th align="right">فایل</th><th align="right">محتوا</th><th align="right">به‌روزرسانی</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json"><code>popular.json</code></a></td><td>شش قیمت پرکاربرد به تومان: دلار، یورو، پوند، طلای ۱۸ عیار، سکهٔ امامی و تتر</td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/latest-toman.json"><code>latest-toman.json</code></a></td><td>همهٔ قیمت‌ها؛ قیمت‌های داخلی به تومان</td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/latest.json"><code>latest.json</code></a></td><td>همان ردیف‌ها؛ قیمت‌های داخلی به ریال</td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/binance.json"><code>binance.json</code></a></td><td>قیمت دلاری رمزارزها در خود بایننس، با نمادهای <code>BINANCE_*</code></td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/symbols.json"><code>symbols.json</code></a></td><td>فهرست همهٔ نمادها با نام، دسته و فایل تاریخچه</td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/index.json"><code>history/index.json</code></a></td><td>فهرست نمادهایی که تاریخچه دارند، با بازهٔ زمانی هر کدام</td><td>هر ۳۰ دقیقه</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USD_IRR_FREE.json"><code>history/{SYMBOL}.json</code></a></td><td>قیمت باز، بیشترین، کمترین و بستهٔ هر روز یک نماد</td><td>روزی یک بار</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/manifest.json"><code>manifest.json</code></a></td><td>فهرست همهٔ فایل‌ها با تعداد ردیف و واحد هر کدام</td><td>هر ۳۰ دقیقه</td></tr>
  </tbody>
</table>

<br clear="all">

<h2 dir="rtl" align="right">پیش از استفاده بدانید</h2>

<ul dir="rtl" align="right">
  <li>در <code>latest.json</code> و <code>latest-toman.json</code> ردیف‌ها بر اساس دسته جدا شده‌اند و در <code>data.categories</code> هستند. در بقیهٔ فایل‌های قیمت، نماد و تاریخچه <code>data</code> یک آرایه است.</li>
  <li>ردیف را با <code>symbol</code> پیدا کنید و واحد پول را از <code>currency</code> همان ردیف بخوانید: <code>IRT</code> تومان، <code>IRR</code> ریال، <code>USD</code> دلار. قیمت‌های جهانی در هر دو فایل به ارز خودشان‌اند؛ بیشترشان به دلار.</li>
  <li><code>stale: true</code> یعنی قیمت قدیمی است. کنار چنین قیمتی زمانش (<code>timestamp</code>) را هم نشان بدهید.</li>
  <li>هر ۱۰ دقیقه یک بار گرفتن فایل کافی است؛ برای هر بازدید سایت آن را از نو نگیرید.</li>
  <li>نام فایل‌ها، نام و نوع فیلدها و شناسهٔ نمادها عوض یا حذف نمی‌شوند؛ فقط ممکن است چیزی اضافه شود.</li>
  <li>قیمت‌ها لحظه‌ای نیستند، فقط برای اطلاع‌رسانی‌اند و توصیهٔ خرید یا فروش نیستند.</li>
</ul>

<p dir="rtl" align="right">
معنی همهٔ فیلدها، زمان‌ها و هشدارها در <a href="https://iran-market.github.io/docs/">مستندات</a> آمده است.
</p>

<h2 dir="rtl" align="right">منبع قیمت‌ها</h2>

<p dir="rtl" align="right">
هر قیمت از منبعی می‌آید که برای آن نماد اولویت دارد و تازه است؛ اگر آن منبع قطع شود، منبع بعدی جایش را می‌گیرد. نام منبع در فیلد <code>source</code> همان ردیف است.
</p>

<ul dir="rtl" align="right">
  <li><code>tgju</code>: بیشتر نمادها، و فایل‌های تاریخچه (در رمزارزها، روزهای جاافتاده، ناقص یا نادرستش از کندل روزانهٔ <code>nobitex</code>، <code>wallex</code> و <code>binance</code> می‌آید)</li>
  <li><code>nobitex</code>، <code>wallex</code> و <code>bitpin</code>: رمزارز به ریال</li>
  <li><code>alanchand</code> و <code>bonbast</code>: پشتیبان ارز، طلا و سکه؛ میزبانشان بیرون از ایران است</li>
  <li><code>talair</code> (tala.ir) و <code>goldapps</code> (شش پلتفرم آنلاین طلا): پشتیبان طلا و نقره</li>
  <li><code>binance</code> و <code>livedata</code> (LiveData.ir): پشتیبان رمزارز، فلزات، انرژی، غلات و شاخص‌های جهانی؛ میزبانشان بیرون از ایران است</li>
  <li><code>coinlore</code>: قیمت دلاری تتر، مونرو و چند رمزارز کوچک، از <a href="https://www.coinlore.com">CoinLore</a>؛ میزبانش بیرون از ایران است</li>
  <li><code>iranmarket</code>: نرخ ریالی رمزارزها که از قیمت دلاری و نرخ تتر محاسبه می‌شود، فقط وقتی هیچ منبع دیگری قیمت تازه ندارد</li>
  <li><code>worldrates</code>: نرخ ارزهای کم‌معامله که از دلار آزاد و نرخ‌های روزانهٔ <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html">بانک مرکزی اروپا</a> و <a href="https://github.com/fawazahmed0/exchange-api">currency-api</a> محاسبه می‌شود، فقط وقتی هیچ منبع دیگری قیمت تازه ندارد</li>
  <li>تاریخچهٔ شاخص کل بورس (<code>TEDPIX</code>) از آذر ۱۳۸۷ تا جایی که <a href="https://huggingface.co/datasets/Farmaanaa/iran_tedpix_stock_index_daily">مجموعه‌دادهٔ باز فرمانا</a> به‌روز شده، الان شهریور ۱۴۰۵، از آن مجموعه با مجوز <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> می‌آید و بعدش از <code>tgju</code>. مقدار باز شدن را آن مجموعه ندارد و ما از بستهٔ روز قبل حساب کرده‌ایم؛ ردیف روزهای تعطیلش را هم کنار گذاشته‌ایم</li>
</ul>

<p dir="rtl" align="right">
اگر دسترسی به منبع‌های داخل ایران قطع شود، فایل‌ها همچنان هر ۳۰ دقیقه منتشر می‌شوند: قیمت‌هایی که منبع دیگری دارند از آن می‌آیند و بقیه با آخرین مقدارشان و <code>stale: true</code> می‌مانند.
</p>

<h2 dir="rtl" align="right">گزارش مشکل</h2>

<p dir="rtl" align="right">
قیمت، نام یا واحد اشتباه دیدید، یا نمادی لازم دارید که نیست؟ یک <a href="https://github.com/iran-market/iran-market.github.io/issues/new">Issue</a> بسازید و شناسهٔ نماد، نام فایل و <code>meta.published_at</code> را بنویسید. فایل‌های پوشهٔ <code>data/</code> خودکار ساخته می‌شوند؛ آن‌ها را ویرایش نکنید.
</p>

<h2 id="english">English</h2>

Free JSON files with Iranian market prices: free-market currency rates, gold, coins, USDT and other crypto, the Tehran Stock Exchange's total index, plus world metals, energy, grains and indexes. No sign-up, no key. More than 1,000 prices are published every 30 minutes, and 129 symbols have a daily history that is rebuilt once a day.

Every file is under `https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/`:

| File | Content |
| --- | --- |
| [`popular.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json) | Six popular prices in toman: USD, EUR, GBP, 18K gold, the Emami coin and USDT |
| [`latest-toman.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/latest-toman.json) | Every price; Iranian prices in toman |
| [`latest.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/latest.json) | The same rows; Iranian prices in rial (10 rials are 1 toman) |
| [`binance.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/binance.json) | Binance's own dollar prices, as `BINANCE_*` symbols |
| [`symbols.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/symbols.json) | Every symbol with its names, category and history file |
| [`history/index.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/index.json) | The symbols that have a history, with the period each one covers |
| [`history/{SYMBOL}.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USD_IRR_FREE.json) | Daily open, high, low and close of one symbol, oldest first |
| [`manifest.json`](https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/manifest.json) | Every published file with its row count and unit |

- In `latest.json` and `latest-toman.json` the rows are grouped under `data.categories`; in the other price, symbol and history files `data` is a list.
- Find a row by `symbol` and read its unit from `currency`: `IRT` toman, `IRR` rial, `USD`, `POINTS` for indexes, pairs and ratios, or the currency of a commodity's own market such as `CNY`.
- `stale: true` marks an outdated price. `timestamp` is the time of the price itself, `checked_at` the last time its source confirmed it.
- `source` names where a price came from. `coinlore` rows come from [CoinLore](https://www.coinlore.com). `worldrates` rows are our own calculation from the free-market dollar and the daily rates of the [European Central Bank](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) and [currency-api](https://github.com/fawazahmed0/exchange-api); they are not the ECB's figures.
- The history of `TEDPIX`, the Tehran Stock Exchange's total index, comes from [Farmaanaa's open data set](https://huggingface.co/datasets/Farmaanaa/iran_tedpix_stock_index_daily) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) from December 2008 to where that set ends (now September 2026), and from TGJU after that. The set has no opening values, so we work them out from the previous close, and its rows for closed days are left out.
- File names, field names, field types and symbols do not change; new ones may be added.
- Fetching a file every 10 minutes is enough. Send the `ETag` back in `If-None-Match` to get an empty 304 when nothing changed.
- The full documentation is in Persian: https://iran-market.github.io/docs/

<h2 dir="rtl" align="right">مجوز</h2>

<p dir="rtl" align="right">
کد رابط، مستندات و مثال‌های این مخزن تحت <a href="LICENSE">مجوز MIT</a> منتشر می‌شوند. دادهٔ بازار متعلق به تولیدکنندگان و ارائه‌دهندگان اصلی آن است.
</p>

<ul dir="rtl" align="right">
  <li>از طرف این پروژه، استفاده از داده‌ها رایگان و آزاد است، از جمله استفادهٔ تجاری و انتشار دوباره؛ مثلاً در اپلیکیشن، سایت یا کانال تلگرام و بله.</li>
  <li>ذکر نام، لوگو یا لینک پروژه اجباری نیست، ولی اگر لینک بدهید ممنون می‌شویم.</li>
  <li>این پروژه فقط از طرف خودش می‌تواند اجازه بدهد، نه از طرف منابع اصلی داده. منبع هر قیمت در فیلد <code>source</code> همان قلم آمده و فهرست منابع در بخش «منبع قیمت‌ها» است. اینکه استفادهٔ شما ذکر نام یا اجازهٔ آن منبع را لازم دارد یا نه، به شرایط خود آن منبع بستگی دارد و بررسی‌اش با شماست.</li>
  <li>دربارهٔ درستی و به‌روز بودن قیمت‌ها یا در دسترس بودن همیشگی فایل‌ها تضمینی نمی‌دهیم و داده همان‌طور که هست ارائه می‌شود. مسئولیت استفاده و نمایش داده و تصمیم‌هایی که بر اساس آن گرفته می‌شود با خود شماست و پروژه مسئولیتی در قبال خسارت‌های ناشی از آن ندارد.</li>
</ul>

**In English.** The MIT license covers this repository's code, documentation and examples. The market data belongs to its original producers and providers.

- From this project's side, the data is free to use, including commercially and for redistribution, for example in an app, a website, or a Telegram or Bale channel.
- Showing our name, logo or a link is not required. A link is appreciated.
- We can only give permission for this project, not for the original data providers. Each item's `source` field names where its price came from. Whether your use needs that provider's credit or permission depends on its own terms, and checking them is up to you.
- The data is provided as is, with no guarantee that it is accurate, up to date or available. You are responsible for how you use and present it, and the project accepts no liability for losses arising from its use.
