# F. Deployment checklist

## Before pushing
- [ ] Read the new service page text (`data/service-content.ts`): confirm you offer everything it describes, including the answers about managed services and deliverables.
- [ ] Confirm address and phone (D).
- [ ] Replace privacy and terms placeholders with reviewed text (cover contact form data, analytics and PDPL).

## Deploy
- [ ] Push `main` to GitHub; Vercel builds it.
- [ ] Set on the host, then redeploy (they are read at build time):

| Variable | Purpose | Secret |
| --- | --- | --- |
| RESEND_API_KEY, CONTACT_FROM_EMAIL | Contact form email | Yes (key) |
| NEXT_PUBLIC_GA_ID | GA4 measurement ID (G-...) | No |
| GOOGLE_SITE_VERIFICATION | Only for the HTML-tag method | No |
| BING_SITE_VERIFICATION | Same, for Bing | No |

- [ ] Send a real test enquiry and check it arrives.
- [ ] Point izentova.com at the new host when you are ready. Keep the email (MX) records unchanged and note the old records so you can switch back.

## Google Search Console
1. Add a **Domain** property for izentova.com and verify with the DNS TXT record (or URL-prefix property with the variable above).
2. Sitemaps → submit `https://izentova.com/sitemap.xml`.
3. URL Inspection → request indexing for home, /solutions and the five services.
4. Check Pages (indexing) and Core Web Vitals after 1–4 weeks.

## Bing Webmaster Tools
Import from Search Console, confirm the sitemap.

## Google Analytics 4
1. Create a property and web stream; copy the ID into NEXT_PUBLIC_GA_ID.
2. Events sent after consent: `generate_lead` (form delivered), `contact_cta_click`, `email_click`, `phone_click`, each with the page. Mark `generate_lead` as a key event.
3. Service → contact: explore `contact_cta_click` by page.
4. Visitors who decline are not counted.

## After launch
- [ ] Rich Results Test on the home and one service page.
- [ ] PageSpeed Insights on mobile for home and /solutions.
- [ ] Set up the Business Profile (D).
