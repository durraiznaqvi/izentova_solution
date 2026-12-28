# D. Local SEO

## Name, address, phone
| Field | Value on the site |
| --- | --- |
| Name | Izentova Solutions |
| Address | 201, Omer bin Abdulaziz, Al Zehra Dist., Riyadh 12211, Saudi Arabia |
| Phone | +966 50 334 6039 |
| Email | contact@izentova.com |

These come from the company's own website. **They are not independently verified.** Confirm the address (spelling of street and district, building number) and match it to your National Address before creating listings. Use the exact same text everywhere.

Done: Riyadh in titles, homepage, footer, about and contact; address in the footer and contact page; address in Organization schema.
Not done: map link. Put the verified Google Maps link in `mapUrl` in `lib/site.ts` and it appears on the contact page and footer.

## Google Business Profile
A Google Maps search and a web search on 28 December 2026 showed no Izentova listing. Check business.google.com with your company account before creating one, to avoid a duplicate.

Setup checklist:
1. Confirm the office receives customers or that staff travel to them (eligibility; choose storefront or service-area accordingly).
2. Name exactly "Izentova Solutions", no added keywords.
3. Primary category: Information technology company. Consider: Software company, Computer security service, Business management consultant (pick from what Google offers).
4. Address, phone, website https://izentova.com, real opening hours.
5. Services: Telecommunications solutions; AI solutions and automation; IT infrastructure and cloud; Managed IT; Cybersecurity; Technology consulting.
6. Verify by the method Google offers (often video: signage, office, proof of management).
7. Add real photos; ask real clients for honest reviews, without incentives.

Suggested description:
> Izentova Solutions is a technology company in Riyadh providing enterprise IT and cloud, artificial intelligence and automation, cybersecurity, telecommunications and technology consulting services to organizations in Saudi Arabia.

## Citations
Bing Places, Apple Business Connect, LinkedIn company page (then set `linkedin` in `lib/site.ts`), Clutch, GoodFirms, the Riyadh Chamber directory if you are a member. No paid link schemes or fake listings.

## Arabic
**Recommended, as a second phase.** Buyers and public-sector procurement in Saudi Arabia often search and read in Arabic. No Arabic pages were created, because unreviewed machine translation would harm trust.

Plan:
1. Start with home, solutions, the five services and contact.
2. Professional translator plus a technical reviewer; research Arabic search terms rather than translating English keywords (for example شركة حلول تقنية المعلومات في الرياض, خدمات الأمن السيبراني, حلول الذكاء الاصطناعي; unmeasured).
3. URLs under /ar/, `lang="ar" dir="rtl"`, reciprocal hreflang (en, ar, x-default), self-canonicals, language switcher, Arabic form messages and email.
4. Check layout in RTL, including the 3D labels and breadcrumbs.
