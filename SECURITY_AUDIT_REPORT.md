# Izentova website: security audit

Date: 28 December 2026. No production system, DNS record or hosting setting was changed.

## Executive summary

- **The new Next.js site** (this repository, not yet deployed) had one critical problem: a
  vulnerable Next.js version. It is upgraded, `npm audit` now reports 0 vulnerabilities, and the
  code and configuration issues found below are fixed and tested.
- **The live site at izentova.com** is a separate static page on Apache. It was only observed, not
  changed. It answers plain HTTP without redirecting to HTTPS and sends no security headers.
- **Testing of the live site is incomplete.** Its bot protection began serving a "One moment,
  please..." challenge to the checks. The challenge was not bypassed.
- This audit does not show that the site is 100% secure. It was not an independent penetration
  test, and not a formal ASVS verification.

## What was inspected

| Area | Finding |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Three.js |
| Backend | One endpoint: `POST /api/contact`. All pages are prebuilt static HTML |
| Email | Resend HTTP API, not yet configured with a key |
| Database, login, sessions, cookies, uploads, admin area | None in the code |
| Third-party scripts or tracking | None; no external requests on any of the 18 pages |
| Live hosting | Apache, GoDaddy certificate; mail on Microsoft 365 |
| Git | 1 commit, 66 tracked files, remote on GitHub (not publicly readable without sign-in) |
| CI/CD | None found |

## Findings

Status: **Confirmed** = observed; **Potential** = a risk under some conditions.

### Fixed in the code

| # | Severity | Status | Finding | Where | Fix and verification |
| --- | --- | --- | --- | --- | --- |
| 1 | Critical | Confirmed (advisory; exploit not attempted) | `next` 16.3.1 had known flaws including remote code execution (Windows-hosted servers, image optimizer, `next/og`), SSRF and cache poisoning | `package.json` | Upgraded to 16.5.3; audit clean |
| 2 | Critical / High | Confirmed (advisory) | 14 further vulnerable packages: `cross-spawn` (critical), `sharp`, `brace-expansion`, `js-yaml`, `source-map-js`, `zod` (high), 8 moderate. Most are lint tooling; `sharp` runs on the server | `package-lock.json` | `npm audit fix`; 0 vulnerabilities, registry signatures verified before the change |
| 3 | Medium | Confirmed | No security headers or CSP; `X-Powered-By` sent | `next.config.ts` | CSP, HSTS, nosniff, frame denial, Referrer-Policy, Permissions-Policy, COOP; header removed. Checked on pages, API and 404 |
| 4 | Medium | Confirmed | Contact rate limit could be bypassed on self-hosting by sending a made-up `x-real-ip` | `app/api/contact/route.ts` | Forwarding headers trusted only on Vercel or with `TRUST_PROXY=1`; total cap lowered to 30 per 10 minutes. Spoof test passes |
| 5 | Low | Potential | Rejected requests were unlimited, and a flood of addresses could clear all counters | same | 30 attempts per visitor; oldest counters evicted instead of clearing |
| 6 | Low | Potential | A trickled request body could hold a connection for a long time | same | Read cut off after 10 seconds |
| 7 | Low | Potential | Provider error text, which can quote an address, was logged | same | Only status and error code are logged |
| 8 | Low | Confirmed | No security logging | `lib/security-log.ts` | JSON events for rejections, rate limits and server errors, with a salted address hash. No form content in test logs |
| 9 | Low | Potential | Image optimizer accepted any local path | `next.config.ts` | Limited to `/work/**` and `/brand/**`; remote URLs refused |
| 10 | Informational | Potential | Inline JSON-LD was not escaped (the data is fixed text, so not exploitable) | `app/layout.tsx`, solution pages | `<` escaped |
| 11 | Informational | Confirmed | Four unused dependencies | `package.json` | Removed |

### Open: live site (needs your approval or your host)

| # | Severity | Status | Finding | Action |
| --- | --- | --- | --- | --- |
| 12 | Medium | Confirmed | `http://izentova.com` and `http://www.izentova.com` answered 200 with no redirect | Add the redirect (see `deploy/apache-current-site.htaccess`) |
| 13 | Medium | Confirmed | The real page response had no HSTS, CSP, frame, nosniff or referrer headers | Same file, or launch the new site |

### Open: remaining risks

| # | Severity | Status | Risk | Recommendation |
| --- | --- | --- | --- | --- |
| 14 | Medium | Confirmed | Privacy Policy and Terms are placeholder text while the form collects personal data | Get reviewed text (including Saudi PDPL) before launch |
| 15 | Low | Potential | CSP allows inline scripts and styles, so it limits XSS damage less than a nonce policy would. No injection point was found | Revisit if user content or third-party scripts are added |
| 16 | Low | Potential | Rate limits and duplicate memory are per server instance | Add a platform firewall rate limit on `/api/contact` |
| 17 | Low | Potential | Someone can use up the total cap and delay genuine enquiries; there is no CAPTCHA | Add Cloudflare Turnstile if abuse appears; the failure message gives the email address |
| 18 | Low | Confirmed | No CAA record and no DNSSEC | Consider both at GoDaddy; a wrong CAA record blocks certificate renewal |
| 19 | Informational | Potential | Enquiry text reaches the team's inbox and may contain links | Treat links in enquiries with care |

## Checks and results

| Check | Result |
| --- | --- |
| Secret patterns in Git history and project files | No matches |
| `detect-secrets` on project files (lock file excluded) | No findings |
| `.env*` excluded from Git; `.env.example` holds placeholders only | Yes |
| Server secrets or source maps in the browser build | None |
| `npm audit`, clean `npm ci` | 0 vulnerabilities |
| Type check, lint, production build | Passed |
| Security tests against a local production server (headers, methods, CORS, file access, traversal, SSRF, reflection, odd JSON, long inputs, slow body, rate limits) | 42 of 42 passed |
| Contact form behaviour (validation, spam, duplicates, header injection, escaping, provider failure), with a stand-in for Resend | 35 of 35 passed |
| 18 pages at 1280px and 390px: CSP violations, broken images, overflow, external requests | None; all 3D views loaded |
| `next dev` with the new headers | No errors. Some 3D views were still loading when checked, with or without the headers |
| Service links, contact form in a browser, back-to-top and email buttons | Passed |
| Automated test suite in the project | None exists |

### Live site (non-destructive)

| Check | Result |
| --- | --- |
| Certificate and TLS | Valid to 3 March 2027; TLS 1.3 works, 1.0 and 1.1 refused |
| `/.env`, `/.git/config`, `/.git/HEAD` | 403 |
| Backup files, admin paths, directory listing, CORS, TRACE | **Not tested** (only the challenge page was returned) |
| Mixed content, external scripts, source maps | **Not tested**, same reason |
| Cookies | None set on the one real page response |
| SPF, DMARC (`p=quarantine`), Microsoft 365 DKIM records | Present |
| Server ports, firewall, control panel, account passwords and two-factor sign-in | **Not tested** (no access) |

Not applicable: SQL/NoSQL injection, authentication, authorization, IDOR, session cookies, file
uploads, admin routes. The code runs no shell commands, and its only outbound request goes to a
fixed Resend address.

## Manual configuration still needed

- Resend account, domain records and `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (see `README.md`).
- A Node host. Set `TRUST_PROXY=1` only outside Vercel, behind a proxy that overwrites `x-real-ip`.
- Two-factor sign-in on GoDaddy, Microsoft 365, GitHub, Vercel and Resend (not checked).
- No exposed credential was found, so no rotation is recommended.

## Monitoring

Use what the host already provides before paying for anything: alert on log lines containing
`[contact]` errors or `contact_error`, review `rate_limit` events weekly, add a free uptime check,
and turn on GitHub Dependabot and secret scanning alerts.

## Production deployment checklist

1. On each computer: stop the dev server, then run `npm ci` to install the patched versions.
2. Review, commit and push the changes.
3. Set the environment variables on the host; never commit them.
4. Deploy to a preview address first. Run `npm audit` and check the response headers.
5. Send one real enquiry and confirm it arrives at `contact@izentova.com`.
6. Point the domain at the new host. Keep the Microsoft 365 mail records unchanged.
7. Confirm that HTTP redirects to HTTPS and that HSTS is present.
8. Add `includeSubDomains` to HSTS only after every subdomain works over HTTPS.
9. Add the firewall rate limit and the uptime check.
