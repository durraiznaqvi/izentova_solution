# C. Technical SEO

| Item | State |
| --- | --- |
| Sitemap | /sitemap.xml, 18 URLs on https://izentova.com |
| robots.txt | Allows all, links the sitemap; CSS and JS not blocked |
| Canonicals | Every page, production domain |
| Redirects | Trailing slash → 308 (covers the old site's URLs); technology-consulting → consulting |
| Status codes | 18 pages 200; unknown URL 404 |
| Indexability | No noindex on pages; noindex header on *.vercel.app only |
| Social | Open Graph and Twitter tags per page |
| Structured data | Organization, WebSite, Service (5), BreadcrumbList |
| Headings, alt, links | One H1 per page; no missing alt; 45 internal links and assets checked, none broken |
| Titles, descriptions | All unique |

**Schema choices**
- Schema Markup Validator (28 Dec 2026), service page graph: 0 errors, 0 warnings.
- Google Rich Results Test: **not run**; run it on the live URL.
- No LocalBusiness until the address and opening hours are confirmed. No FAQPage: Google no longer shows FAQ rich results. No reviews or ratings.

## Lighthouse (lab, local production build)

Test machine has no graphics card, so 3D is drawn in software and blocking time with 3D is greatly exaggerated. "After" shows what a device taking the flat fallback gets.

| Page | Before perf / TBT | After, 3D skipped | After, 3D forced on | LCP after | CLS |
| --- | --- | --- | --- | --- | --- |
| Home mobile | 62 / 20.4 s | 89 / 0.43 s | 63 / 19.1 s | 0.9 s | 0 |
| Home desktop | 64 / 4.2 s | 100 / 0 s | 64 / 4.2 s | 0.3 s | 0 |
| Solutions mobile | 69 / 143 s | 97 / 0.19 s | 69 / 139 s | 0.9 s | 0 |
| AI mobile | 66 / 25.3 s | 98 / 0.15 s | 66 / 23.5 s | 0.9 s | 0 |
| Contact mobile | 95 / 0.25 s | 96 / 0.24 s | 95 / 0.27 s | 0.8 s | 0 |

SEO, accessibility and best practices scored 100 on all tested pages afterwards.

**Read with care:** the gain is for weak devices. Capable phones still run the 3D, and that was not measured on real hardware. INP cannot be measured in a lab. After launch, check PageSpeed Insights and Search Console's Core Web Vitals; if mobile is poor, show the flat artwork on all small screens.

## Other checks
Build, type check and lint passed; npm audit 0 vulnerabilities. Contact API 35 of 35 checks passed; the form's success, failure and double-submit paths worked at 1280, 390 and 320 px against a mock email service. Analytics: nothing loads before consent or after declining. The project has no test suite of its own.
