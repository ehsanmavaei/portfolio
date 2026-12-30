# Persian SEO keyword notes

Research date: 30 December 2026.

Sources:

- Google Autocomplete (`suggestqueries.google.com`, `hl=fa`, `gl=ir`) for head terms people in Iran type.
- Google result pages and competing service pages for the same queries (agency and freelancer landings).
- Job-board language for React / Next.js hiring (Jobinja and similar listings).

Scope: all of Iran. City modifiers (`طراحی سایت در تهران`, `مشهد`, `اصفهان`, …) show up constantly in autocomplete, but this site targets the whole country, so pages do **not** chase a single city.

These notes pick page targets. They are not search-volume numbers.

## What people actually type

### Website and shop intent (buyers)

| Query | Autocomplete signal | Notes |
| --- | --- | --- |
| طراحی سایت | Very strong head term | Related: فروشگاهی، وردپرس، قیمت، رایگان، چیست |
| طراحی سایت فروشگاهی | Strong commercial | Related: قیمت، حرفه‌ای، اختصاصی، وردپرس |
| طراحی فروشگاه اینترنتی | Strong commercial | Same intent as فروشگاهی |
| طراحی سایت شرکتی | Strong commercial | Related: قیمت، حرفه‌ای، ارزان |
| طراحی سایت اختصاصی | Medium-strong | Related: فروشگاهی، یا وردپرس، صنعتی |
| طراحی وب سایت / طراحی وبسایت | Strong variants of طراحی سایت | Same hub intent |
| سفارش طراحی سایت | Commercial | Related: فروشگاهی، شرکتی، اختصاصی |
| هزینه طراحی سایت / قیمت طراحی سایت | High commercial investigation | Answer with process, not invented numbers |
| ساخت سایت فروشگاهی | Mixed with DIY / free builders | Weaker fit than طراحی سایت فروشگاهی |
| طراحی سایت صنعتی | Present | Fits Pumpaj case study |
| طراحی سایت دوزبانه | Present, lower volume | Fits Pumpaj |
| شرکت طراحی سایت | Strong, agency-seeking | We are a developer, not an agency roster |

WordPress, Elementor, رایگان, and هوش مصنوعی dominate many suggestions. Those queries are real, but they are a poor match for a custom React / Next.js offer, so pages mention custom build quality without pretending to sell WordPress packages.

### Software and web-app intent

| Query | Autocomplete signal | Notes |
| --- | --- | --- |
| طراحی اپلیکیشن تحت وب | Present, thinner than طراحی سایت | Exact match exists |
| ساخت اپلیکیشن تحت وب | Present | Related: آموزش ساخت… |
| طراحی پنل مدیریت | Present | Fits admin portals |
| برنامه نویس وب | Strong, mixed job/info | Related: استخدام، وب اپلیکیشن |

### Café / restaurant software

| Query | Autocomplete signal | Notes |
| --- | --- | --- |
| نرم افزار مدیریت کافه | Strong product intent | Related: و رستوران، رایگان |
| نرم افزار مدیریت کافه و رستوران | Strong | Best combined target |
| نرم افزار مدیریت رستوران | Strong | Related: کافه رستوران، بهترین |
| نرم افزار کافه / نرم افزار کافه و رستوران | Present | Same cluster |
| سیستم مدیریت کافه | Present | Same cluster |
| منوی دیجیتال کافه | Present, often branded café names | Supporting term, not the page H1 |

Many of these searches want to **buy a product**. Mavito is a real product (`mavito.ir`). The landing page can speak to café owners looking for software, and still offer custom work when a venue needs something specific. Do not invent customer counts or prices.

### Hiring / freelance intent

| Query | Autocomplete signal | Notes |
| --- | --- | --- |
| استخدام برنامه نویس ری اکت | Present | Related: ری اکت نیتیو |
| برنامه نویس ری اکت | Present | Related: استخدام، حقوق |
| استخدام برنامه نویس next js | Present | Also typed as `next.js` / `next js` |
| برنامه نویس next js | Present | Same cluster |
| استخدام برنامه نویس فرانت اند | Strong | Related: دورکاری |
| برنامه نویس فرانت اند دورکاری | Present | Remote intent |
| استخدام برنامه نویس فول استک | Present | Related: وب |
| برنامه نویس فریلنسر | Present | Related: استخدام برنامه نویس فریلنسر |
| فریلنسر طراحی سایت | Present | Buyer + freelancer mix |

`استخدام برنامه نویس ری اکت دورکار` and `برنامه نویس ری اکت فریلنسر` returned no autocomplete, so the hire page uses the attested forms: استخدام، ری اکت، Next.js، دورکاری، فریلنسر.

## Chosen pages and slugs

Latin slugs stay short and readable. Persian keywords live in titles, H1s, and copy.

| URL | Primary keyword | Supporting terms |
| --- | --- | --- |
| `/fa/services/` | طراحی سایت | طراحی وب سایت، سفارش طراحی سایت، برنامه نویس فریلنسر |
| `/fa/website-design/` | طراحی سایت شرکتی | طراحی سایت اختصاصی، طراحی سایت صنعتی، طراحی سایت دوزبانه |
| `/fa/online-shop-design/` | طراحی سایت فروشگاهی | طراحی فروشگاه اینترنتی، طراحی سایت فروشگاهی اختصاصی |
| `/fa/web-app-development/` | طراحی اپلیکیشن تحت وب | ساخت اپلیکیشن تحت وب، طراحی پنل مدیریت |
| `/fa/cafe-restaurant-software/` | نرم افزار مدیریت کافه و رستوران | نرم افزار مدیریت کافه، نرم افزار مدیریت رستوران، منوی دیجیتال کافه |
| `/fa/hire-nextjs-developer/` | استخدام برنامه نویس Next.js | استخدام برنامه نویس ری اکت، برنامه نویس فریلنسر، دورکاری |

## Why these six pages

1. **Hub** captures the broadest buyer query (`طراحی سایت`) and routes people to a service page.
2. **Corporate / custom sites** and **online shops** are the two commercial clusters with the clearest “I want someone to build this” intent.
3. **Web apps** covers panel, dashboard, and custom software searches that are not a brochure site.
4. **Café software** matches a product Ehsan already runs (Mavito) and a distinct query family.
5. **Hire page** matches employer language (`استخدام برنامه نویس ری اکت` / `Next.js`) instead of mixing it into buyer pages.

## On-page rules used

- One primary keyword per URL, used in the title, H1, and first paragraph, then written naturally.
- Unique meta description per page.
- No invented prices, review counts, or testimonials. Price copy stays: «قیمت بر اساس نیاز پروژه؛ مشاوره رایگان».
- Contact on these pages is Telegram only.
- No hreflang on these URLs: they have no English counterpart.
- Existing portfolio URLs (`/en/`, `/fa/`) stay unchanged and keep their current hreflang pair.
