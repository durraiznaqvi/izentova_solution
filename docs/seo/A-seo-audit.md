# A. SEO audit

**Stack:** Next.js 16 App Router, pre-rendered pages, hosted on Vercel (izentovasolution.vercel.app). izentova.com still serves an earlier static build from GoDaddy (Apache).

**Method:** crawl of all 18 routes (Vercel copy, then a local production build), a check of izentova.com, and Lighthouse on four pages.

**Already sound before this work:** all pages returned 200, had unique titles and descriptions, one H1, canonicals on izentova.com, alt text on images, a sitemap and an open robots.txt.

## Issues

| Issue | Affected URL | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| 3D rendering blocked the main thread (lab TBT up to 143 s on software rendering) | /, /solutions, service pages | High | Skip 3D on weak or software-rendered devices; start it after load and idle | Implemented. No change on devices that run 3D (see C) |
| Titles and descriptions did not mention services or location | /, /solutions, services, /about, /contact, /industries | High | Rewritten per page | Implemented |
| Homepage H1 and intro did not say what or where | / | High | Added "IT solutions company in Riyadh, Saudi Arabia" to the H1; rewrote the lead | Implemented |
| Service pages thin: no explanation, applications or questions | /solutions/* | High | Unique copy, industry applications, 3 FAQs, related services, CTA | Implemented. Owner should check every statement |
| Disciplines not explained together | /solutions | Medium | New section with descriptive links | Implemented |
| No Service or WebSite schema; breadcrumbs only on service pages | all | Medium | Added | Implemented |
| Requested URL /solutions/technology-consulting did not exist | that URL | Low | 308 redirect to /solutions/consulting | Implemented |
| *.vercel.app copy indexable | Vercel host | Medium | `X-Robots-Tag: noindex` on that host | Implemented |
| Sitemap dates changed on every build | /sitemap.xml | Low | Removed | Implemented |
| Heading levels skipped | /case-studies | Low | Added section heading | Implemented |
| No analytics or search console | site | High | Consent-based GA4 and verification tags, switched on by environment variables | Code done. **Needs owner accounts** |
| Privacy and terms are placeholder text | /privacy, /terms | High | Legal text | **Open: owner or lawyer** |
| Insights page is empty | /insights | Medium | Publish expert-reviewed articles (E) | Open |
| Case studies under "More engagement areas" have no details | /, /case-studies | Medium | Add real, approved details or remove | Open: confirm they are genuine engagements |
| Domain Rating 0 (Ahrefs, 28 Dec 2026) | izentova.com | Medium | Genuine directory listings, partner and client links | Open |
| No Google Business Profile found | - | High | See D | Open: owner |
| No Arabic pages | site | Medium | See D | Not built, by design |
| izentova.com runs the older build | izentova.com | High | Deploy and switch the domain (F) | Open: needs your approval for DNS |
