<h1 dir="rtl" align="right">نمادها</h1>

<p dir="rtl" align="right">
هر قیمت یک شناسهٔ ثابت دارد، مثل <code>USD_IRR_FREE</code> برای دلار آزاد. شناسه‌ها عوض نمی‌شوند. فهرست کامل و همیشه به‌روز در <a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/symbols.json"><code>symbols.json</code></a> است و در <a href="https://iran-market.github.io/#prices">جدول قیمت‌ها</a> می‌توانید با نام فارسی، نام انگلیسی یا شناسه جست‌وجو کنید.
</p>

<h2 dir="rtl" align="right">الگوی شناسه‌ها</h2>

<table dir="rtl" align="right">
  <thead><tr><th align="right">الگو</th><th align="right">معنی</th><th align="right">نمونه</th></tr></thead>
  <tbody>
    <tr><td><code>{ارز}_IRR_FREE</code></td><td>نرخ بازار آزاد ارز</td><td><code>EUR_IRR_FREE</code></td></tr>
    <tr><td><code>GOLD_*</code> <code>SILVER_*</code></td><td>طلا و نقرهٔ بازار ایران</td><td><code>GOLD_18K_IRR</code></td></tr>
    <tr><td><code>COIN_*</code></td><td>سکه</td><td><code>COIN_EMAMI_IRR</code></td></tr>
    <tr><td><code>{رمزارز}_IRR</code></td><td>رمزارز در صرافی‌های ایران</td><td><code>USDT_IRR</code></td></tr>
    <tr><td><code>{رمزارز}_USD</code></td><td>رمزارز به دلار</td><td><code>BTC_USD</code></td></tr>
    <tr><td><code>BINANCE_*</code></td><td>قیمت خود بایننس</td><td><code>BINANCE_BTC_USD</code></td></tr>
    <tr><td><code>*_USD</code></td><td>قیمت جهانی به دلار</td><td><code>BRENT_USD</code></td></tr>
  </tbody>
</table>

<br clear="all">

<p dir="rtl" align="right">
<code>IRR</code> در شناسه فقط می‌گوید قیمت داخلی است. واحد عدد را از فیلد <code>currency</code> بخوانید: در <code>latest.json</code> ریال و در <code>latest-toman.json</code> و تاریخچه تومان.
</p>

<h2 dir="rtl" align="right">۱۲۹ نماد با تاریخچهٔ روزانه</h2>

<p dir="rtl" align="right">
فایل هر کدام <code>history/{شناسه}.json</code> است. تعداد روزها و تاریخ آخرین به‌روزرسانی در <a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/index.json"><code>history/index.json</code></a> آمده است.
</p>

<h3 dir="rtl" align="right">ارز</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USD_IRR_FREE.json"><code>USD_IRR_FREE</code></a></td><td>دلار آمریکا (بازار آزاد)</td><td>تومان</td><td>آذر ۱۳۹۰</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/EUR_IRR_FREE.json"><code>EUR_IRR_FREE</code></a></td><td>یورو (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۱</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GBP_IRR_FREE.json"><code>GBP_IRR_FREE</code></a></td><td>پوند انگلیس (بازار آزاد)</td><td>تومان</td><td>شهریور ۱۳۹۱</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AED_IRR_FREE.json"><code>AED_IRR_FREE</code></a></td><td>درهم امارات (بازار آزاد)</td><td>تومان</td><td>شهریور ۱۳۹۱</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/TRY_IRR_FREE.json"><code>TRY_IRR_FREE</code></a></td><td>لیر ترکیه (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/CAD_IRR_FREE.json"><code>CAD_IRR_FREE</code></a></td><td>دلار کانادا (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/CHF_IRR_FREE.json"><code>CHF_IRR_FREE</code></a></td><td>فرانک سوئیس (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/CNY_IRR_FREE.json"><code>CNY_IRR_FREE</code></a></td><td>یوان چین (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/JPY_IRR_FREE.json"><code>JPY_IRR_FREE</code></a></td><td>ین ژاپن (۱۰۰ ین) (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/IQD_IRR_FREE.json"><code>IQD_IRR_FREE</code></a></td><td>دینار عراق (بازار آزاد)</td><td>تومان</td><td>مرداد ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AUD_IRR_FREE.json"><code>AUD_IRR_FREE</code></a></td><td>دلار استرالیا (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SGD_IRR_FREE.json"><code>SGD_IRR_FREE</code></a></td><td>دلار سنگاپور (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/NZD_IRR_FREE.json"><code>NZD_IRR_FREE</code></a></td><td>دلار نیوزیلند (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/HKD_IRR_FREE.json"><code>HKD_IRR_FREE</code></a></td><td>دلار هنگ کنگ (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AFN_IRR_FREE.json"><code>AFN_IRR_FREE</code></a></td><td>افغانی (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/PKR_IRR_FREE.json"><code>PKR_IRR_FREE</code></a></td><td>روپیه پاکستان (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/RUB_IRR_FREE.json"><code>RUB_IRR_FREE</code></a></td><td>روبل روسیه (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/INR_IRR_FREE.json"><code>INR_IRR_FREE</code></a></td><td>روپیه هند (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SAR_IRR_FREE.json"><code>SAR_IRR_FREE</code></a></td><td>ریال عربستان (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/QAR_IRR_FREE.json"><code>QAR_IRR_FREE</code></a></td><td>ریال قطر (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BHD_IRR_FREE.json"><code>BHD_IRR_FREE</code></a></td><td>دینار بحرین (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AZN_IRR_FREE.json"><code>AZN_IRR_FREE</code></a></td><td>منات آذربایجان (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/OMR_IRR_FREE.json"><code>OMR_IRR_FREE</code></a></td><td>ریال عمان (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/KWD_IRR_FREE.json"><code>KWD_IRR_FREE</code></a></td><td>دینار کویت (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/NOK_IRR_FREE.json"><code>NOK_IRR_FREE</code></a></td><td>کرون نروژ (بازار آزاد)</td><td>تومان</td><td>تیر ۱۳۹۳</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">طلا</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_18K_IRR.json"><code>GOLD_18K_IRR</code></a></td><td>طلای ۱۸ عیار (هر گرم)</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_24K_IRR.json"><code>GOLD_24K_IRR</code></a></td><td>طلای ۲۴ عیار (هر گرم)</td><td>تومان</td><td>اردیبهشت ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_USED_IRR.json"><code>GOLD_USED_IRR</code></a></td><td>طلای دست دوم (هر گرم)</td><td>تومان</td><td>اسفند ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_MESGHAL_IRR.json"><code>GOLD_MESGHAL_IRR</code></a></td><td>مثقال طلا</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_MELTED_WHOLESALE.json"><code>GOLD_MELTED_WHOLESALE</code></a></td><td>آبشده بنکداری</td><td>تومان</td><td>فروردین ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_17.json"><code>GOLD_17</code></a></td><td>مثقال / بدون حباب</td><td>تومان</td><td>فروردین ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_FUTURES.json"><code>GOLD_FUTURES</code></a></td><td>آبشده نقدی</td><td>تومان</td><td>اسفند ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_WORLD_FUTURES.json"><code>GOLD_WORLD_FUTURES</code></a></td><td>آبشده کمتر از کیلو</td><td>تومان</td><td>اسفند ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_18K_740_IRR.json"><code>GOLD_18K_740_IRR</code></a></td><td>طلای ۱۸ عیار ۷۴۰ (هر گرم)</td><td>تومان</td><td>اسفند ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_17_COIN.json"><code>GOLD_17_COIN</code></a></td><td>مثقال / بر مبنای سکه</td><td>تومان</td><td>اسفند ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/GOLD_MELTED_TRANSFER.json"><code>GOLD_MELTED_TRANSFER</code></a></td><td>آبشده معاملاتی</td><td>تومان</td><td>فروردین ۱۳۹۶</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">سکه</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_EMAMI_IRR.json"><code>COIN_EMAMI_IRR</code></a></td><td>سکه امامی</td><td>تومان</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_BAHAR_IRR.json"><code>COIN_BAHAR_IRR</code></a></td><td>سکه بهار آزادی</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_HALF_IRR.json"><code>COIN_HALF_IRR</code></a></td><td>نیم سکه</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_QUARTER_IRR.json"><code>COIN_QUARTER_IRR</code></a></td><td>ربع سکه</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_GRAMI_IRR.json"><code>COIN_GRAMI_IRR</code></a></td><td>سکه گرمی</td><td>تومان</td><td>تیر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_EMAMI_RETAIL_IRR.json"><code>COIN_EMAMI_RETAIL_IRR</code></a></td><td>سکه امامی (تک‌فروشی)</td><td>تومان</td><td>تیر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_BAHAR_RETAIL_IRR.json"><code>COIN_BAHAR_RETAIL_IRR</code></a></td><td>سکه بهار آزادی (تک‌فروشی)</td><td>تومان</td><td>تیر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_HALF_RETAIL_IRR.json"><code>COIN_HALF_RETAIL_IRR</code></a></td><td>نیم سکه (تک‌فروشی)</td><td>تومان</td><td>تیر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_QUARTER_RETAIL_IRR.json"><code>COIN_QUARTER_RETAIL_IRR</code></a></td><td>ربع سکه (تک‌فروشی)</td><td>تومان</td><td>تیر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_GRAMI_RETAIL_IRR.json"><code>COIN_GRAMI_RETAIL_IRR</code></a></td><td>سکه گرمی (تک‌فروشی)</td><td>تومان</td><td>تیر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_EMAMI_BUBBLE_IRR.json"><code>COIN_EMAMI_BUBBLE_IRR</code></a></td><td>حباب سکه امامی</td><td>تومان</td><td>دی ۱۳۹۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_BAHAR_BUBBLE_IRR.json"><code>COIN_BAHAR_BUBBLE_IRR</code></a></td><td>حباب سکه بهار آزادی</td><td>تومان</td><td>بهمن ۱۳۹۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_HALF_BUBBLE_IRR.json"><code>COIN_HALF_BUBBLE_IRR</code></a></td><td>حباب نیم سکه</td><td>تومان</td><td>بهمن ۱۳۹۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_QUARTER_BUBBLE_IRR.json"><code>COIN_QUARTER_BUBBLE_IRR</code></a></td><td>حباب ربع سکه</td><td>تومان</td><td>بهمن ۱۳۹۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COIN_GRAMI_BUBBLE_IRR.json"><code>COIN_GRAMI_BUBBLE_IRR</code></a></td><td>حباب سکه گرمی</td><td>تومان</td><td>بهمن ۱۳۹۷</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">فلزات گران‌بها</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/XAU_USD.json"><code>XAU_USD</code></a></td><td>انس طلا</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SILVER.json"><code>SILVER</code></a></td><td>انس نقره</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SILVER_999_IRR.json"><code>SILVER_999_IRR</code></a></td><td>نقره ۹۹۹ (هر گرم)</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/PLATINUM.json"><code>PLATINUM</code></a></td><td>انس پلاتین</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/PALLADIUM.json"><code>PALLADIUM</code></a></td><td>انس پالادیوم</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">رمزارز</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USDT_IRR.json"><code>USDT_IRR</code></a></td><td>تتر (ریالی)</td><td>تومان</td><td>شهریور ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BTC_USD.json"><code>BTC_USD</code></a></td><td>بیت‌کوین</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ETH_USD.json"><code>ETH_USD</code></a></td><td>اتریوم</td><td>دلار</td><td>مرداد ۱۳۹۴</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DOGE_USD.json"><code>DOGE_USD</code></a></td><td>دوج‌کوین</td><td>دلار</td><td>آذر ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SOL_USD.json"><code>SOL_USD</code></a></td><td>سولانا</td><td>دلار</td><td>فروردین ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/XRP_USD.json"><code>XRP_USD</code></a></td><td>ریپل</td><td>دلار</td><td>مرداد ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BNB_USD.json"><code>BNB_USD</code></a></td><td>بایننس کوین</td><td>دلار</td><td>مرداد ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ADA_USD.json"><code>ADA_USD</code></a></td><td>کاردانو</td><td>دلار</td><td>مهر ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/TRX_USD.json"><code>TRX_USD</code></a></td><td>ترون</td><td>دلار</td><td>شهریور ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/LTC_USD.json"><code>LTC_USD</code></a></td><td>لایت‌کوین</td><td>دلار</td><td>اردیبهشت ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DASH_USD.json"><code>DASH_USD</code></a></td><td>دش</td><td>دلار</td><td>بهمن ۱۳۹۲</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/XMR_USD.json"><code>XMR_USD</code></a></td><td>مونرو</td><td>دلار</td><td>اردیبهشت ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/XLM_USD.json"><code>XLM_USD</code></a></td><td>استلار</td><td>دلار</td><td>مرداد ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USDT_USD.json"><code>USDT_USD</code></a></td><td>تتر</td><td>دلار</td><td>اسفند ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ETC_USD.json"><code>ETC_USD</code></a></td><td>اتریوم کلاسیک</td><td>دلار</td><td>مرداد ۱۳۹۵</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BCH_USD.json"><code>BCH_USD</code></a></td><td>بیت‌کوین کش</td><td>دلار</td><td>مرداد ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/LINK_USD.json"><code>LINK_USD</code></a></td><td>چین‌لینک</td><td>دلار</td><td>شهریور ۱۳۹۶</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USDC_USD.json"><code>USDC_USD</code></a></td><td>یو اس دی کوین</td><td>دلار</td><td>مهر ۱۳۹۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SHIB_USD.json"><code>SHIB_USD</code></a></td><td>شیبا</td><td>دلار</td><td>مرداد ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DOT_USD.json"><code>DOT_USD</code></a></td><td>پولکادات</td><td>دلار</td><td>مرداد ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AVAX_USD.json"><code>AVAX_USD</code></a></td><td>آوالانچ</td><td>دلار</td><td>مهر ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/TON_USD.json"><code>TON_USD</code></a></td><td>تون‌کوین</td><td>دلار</td><td>شهریور ۱۴۰۰</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BTC_IRR.json"><code>BTC_IRR</code></a></td><td>بیت‌کوین</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BNB_IRR.json"><code>BNB_IRR</code></a></td><td>بایننس کوین</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DOGE_IRR.json"><code>DOGE_IRR</code></a></td><td>دوج‌کوین</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ADA_IRR.json"><code>ADA_IRR</code></a></td><td>کاردانو</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/TRX_IRR.json"><code>TRX_IRR</code></a></td><td>ترون</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/SOL_IRR.json"><code>SOL_IRR</code></a></td><td>سولانا</td><td>تومان</td><td>مهر ۱۴۰۰</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DOT_IRR.json"><code>DOT_IRR</code></a></td><td>پولکادات</td><td>تومان</td><td>مهر ۱۴۰۰</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/AVAX_IRR.json"><code>AVAX_IRR</code></a></td><td>آوالانچ</td><td>تومان</td><td>دی ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/LINK_IRR.json"><code>LINK_IRR</code></a></td><td>چین‌لینک</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/USDC_IRR.json"><code>USDC_IRR</code></a></td><td>یو اس دی کوین</td><td>تومان</td><td>آبان ۱۳۹۹</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">انرژی</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BRENT_USD.json"><code>BRENT_USD</code></a></td><td>نفت برنت</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/OIL.json"><code>OIL</code></a></td><td></td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ENERGY_NATURAL_GAS.json"><code>ENERGY_NATURAL_GAS</code></a></td><td>گاز طبیعی</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/OPEC_BASKET_USD.json"><code>OPEC_BASKET_USD</code></a></td><td>سبد نفتی اوپک</td><td>دلار</td><td>اسفند ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ENERGY_GASOLINE_RBOB.json"><code>ENERGY_GASOLINE_RBOB</code></a></td><td>بنزین (RBOB)</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_SOYBEAN_OIL.json"><code>COMMODITY_SOYBEAN_OIL</code></a></td><td>روغن سویا</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">کالا و فلز</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LONDON_COFFEE.json"><code>COMMODITY_LONDON_COFFEE</code></a></td><td></td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_US_COFFEE_C.json"><code>COMMODITY_US_COFFEE_C</code></a></td><td></td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LONDON_COCOA.json"><code>COMMODITY_LONDON_COCOA</code></a></td><td></td><td>پوند</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_US_COCOA.json"><code>COMMODITY_US_COCOA</code></a></td><td></td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_US_SUGAR_NO11.json"><code>COMMODITY_US_SUGAR_NO11</code></a></td><td>شکر</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_CORN.json"><code>COMMODITY_CORN</code></a></td><td>ذرت</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LONDON_WHEAT.json"><code>COMMODITY_LONDON_WHEAT</code></a></td><td>گندم</td><td>پوند</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_US_WHEAT.json"><code>COMMODITY_US_WHEAT</code></a></td><td>گندم</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_ROUGH_RICE.json"><code>COMMODITY_ROUGH_RICE</code></a></td><td>برنج</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_SOYBEANS.json"><code>COMMODITY_SOYBEANS</code></a></td><td>سویا</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_COTTON.json"><code>COMMODITY_COTTON</code></a></td><td>پنبه</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_BARLEY.json"><code>COMMODITY_BARLEY</code></a></td><td>جو</td><td>روپیهٔ هند</td><td>مرداد ۱۴۰۵</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_OATS.json"><code>COMMODITY_OATS</code></a></td><td>جو دو‌سر</td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_TEA.json"><code>COMMODITY_TEA</code></a></td><td></td><td>روپیهٔ هند</td><td>مرداد ۱۴۰۵</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_SOYBEAN_MEAL.json"><code>COMMODITY_SOYBEAN_MEAL</code></a></td><td>کنجاله سویا</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LUMBER.json"><code>COMMODITY_LUMBER</code></a></td><td></td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LIVE_CATTLE.json"><code>COMMODITY_LIVE_CATTLE</code></a></td><td></td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_FEED_CATTLE.json"><code>COMMODITY_FEED_CATTLE</code></a></td><td></td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_LONDON_SUGAR.json"><code>COMMODITY_LONDON_SUGAR</code></a></td><td></td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/COMMODITY_ORANGE_JUICE.json"><code>COMMODITY_ORANGE_JUICE</code></a></td><td></td><td>سنت</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/ALUMINIUM.json"><code>ALUMINIUM</code></a></td><td>آلومینیوم</td><td>دلار</td><td>خرداد ۱۳۹۳</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_COPPER2.json"><code>BASE_GLOBAL_COPPER2</code></a></td><td>مس (تن)</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_IRON_ORE.json"><code>BASE_GLOBAL_IRON_ORE</code></a></td><td>سنگ آهن</td><td>یوان</td><td>مرداد ۱۴۰۵</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_NICKEL.json"><code>BASE_GLOBAL_NICKEL</code></a></td><td>نیکل (تن)</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_ZINC.json"><code>BASE_GLOBAL_ZINC</code></a></td><td>روی (تن)</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_LEAD.json"><code>BASE_GLOBAL_LEAD</code></a></td><td>سرب (تن)</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_GLOBAL_TIN.json"><code>BASE_GLOBAL_TIN</code></a></td><td>قلع</td><td>دلار</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/BASE_US_STEEL_COIL.json"><code>BASE_US_STEEL_COIL</code></a></td><td></td><td>دلار</td><td>مرداد ۱۳۹۲</td></tr>
  </tbody>
</table>

<br clear="all">

<h3 dir="rtl" align="right">جفت‌ارز و شاخص</h3>

<table dir="rtl" align="right">
  <thead><tr><th align="right">شناسه</th><th align="right">نام</th><th align="right">واحد</th><th align="right">شروع تاریخچه</th></tr></thead>
  <tbody>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/TEDPIX.json"><code>TEDPIX</code></a></td><td>شاخص کل بورس تهران</td><td>واحد</td><td>آذر ۱۳۸۷</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_EUR_USD.json"><code>DIFF_EUR_USD</code></a></td><td>EUR/USD</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_GBP_USD.json"><code>DIFF_GBP_USD</code></a></td><td>GBP/USD</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_USD_JPY.json"><code>DIFF_USD_JPY</code></a></td><td>USD/JPY</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_USD_CHF.json"><code>DIFF_USD_CHF</code></a></td><td>USD/CHF</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_AUD_USD.json"><code>DIFF_AUD_USD</code></a></td><td>AUD/USD</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
    <tr><td><a href="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/history/DIFF_USD_CAD.json"><code>DIFF_USD_CAD</code></a></td><td>USD/CAD</td><td>واحد</td><td>دی ۱۳۸۹</td></tr>
  </tbody>
</table>

<br clear="all">
