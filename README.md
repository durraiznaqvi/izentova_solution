# Izentova Solutions — Website

Next.js website for izentova.com.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons · Manrope and Inter self-hosted through `next/font/local` (`app/fonts/`).

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

## Design system (white and Crusoe green)

Tokens live at the top of `app/globals.css`: green `#165D31`, deep green `#104523`,
soft `#EAF3ED`, mint `#F4F8F5`, ink `#171B18`, muted `#6B756E`, border `#DCE8DF`.
Shared classes: `.btn-*`, `.card`, `.hairline`, `.section`, `.section-head`, `.deep`, `.input`.
Company details are in `lib/site.ts`. Green logo variants are `public/brand/logo-green*.png`
and `mark-green.png`; the original cyan artwork is kept alongside them.

## 3D visuals

Built with Three.js in `components/three/` (`models.ts` holds the six service models, built in
code; `engine.ts` shares one WebGL context between views; `Stage.tsx` lazy-loads them). Views pause
off screen, hold still for reduced-motion users and fall back to icons or a flat diagram without
WebGL. Small icons are Lucide SVGs (`components/ui/SolutionGlyph.tsx`).

## Pages

`/`, `/solutions`, six `/solutions/[slug]` pages, `/industries`, `/about`, `/case-studies`,
`/insights`, `/careers`, `/contact`, `/privacy`, `/terms`.

## Contact form is switched off

The form is temporarily disabled until a reviewed privacy policy and disclosures are published.
The page shows a notice with the email address, and `/api/contact` answers every POST with 503
without reading or sending anything. The form code is unchanged.

To switch it back on: publish the reviewed text on `/privacy` (and link it from the form if
advised), set `contactFormEnabled` to `true` in `lib/contact-status.ts`, deploy, then send one
test enquiry and confirm it arrives.

## Contact form setup

The form posts to `app/api/contact/route.ts`, which emails each enquiry to `contact@izentova.com`
through [Resend](https://resend.com). It needs a host that runs Node (for example Vercel, or
`npm run build && npm start`). Static file hosting cannot run it.

1. Create a Resend account. Under **Domains**, add `izentova.com`.
2. At the DNS host (GoDaddy), add exactly the records Resend shows, then press **Verify**. Leave the
   existing Microsoft 365 `MX`, SPF and DMARC records as they are.
3. Create an API key with **Sending access** only.
4. Set these server environment variables (locally in `.env.local`, see `.env.example`):

   | Variable | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the key from step 3 |
   | `CONTACT_FROM_EMAIL` | `Izentova Website <website@izentova.com>` (any address on the verified domain) |

5. Redeploy, send a test enquiry, and check that it arrives at `contact@izentova.com` (look in
   Junk too) and that **Reply** addresses the sender.

Protection: same-origin check, 32 KB body limit, server validation, honeypot and timing traps,
duplicate suppression, and limits of 5 messages per visitor and 30 in total per 10 minutes.
The per-visitor limit needs a trusted address: automatic on Vercel, `TRUST_PROXY=1` elsewhere. The counters live in
memory, so on serverless hosting use the platform's firewall rate limit as well. If spam still gets
through, add Cloudflare Turnstile. Enquiries are not stored; the mailbox is the record, and failed
sends are logged by reference number only.

## Before launch

- **Contact form:** follow "Contact form setup" below. It does not deliver until that is done.
- `/privacy` and `/terms` are still placeholder text and need reviewed legal copy.
- Add the LinkedIn page URL in `lib/site.ts` to show the link in the footer.
- Confirm `contact@izentova.com` receives mail.
- Read `SECURITY_AUDIT_REPORT.md` and work through its deployment checklist.
