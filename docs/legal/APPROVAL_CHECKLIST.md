# Approval checklist (internal)

- [ ] Management has answered every item in LEGAL_INFORMATION_REQUIRED.md
- [ ] Saudi counsel has reviewed both documents and the issues list
- [ ] Transfer mechanism, risk assessments and processor contracts are in place
- [ ] All `[[...]]` markers in `data/legal.ts` are resolved (the build fails otherwise)
- [ ] Approver and date recorded here:
- [ ] In `lib/legal.ts`: set `legalApproved = true` and `legalLastUpdated` to the publication date
- [ ] Deploy; check both pages, the sitemap and that `noindex` is gone
- [ ] Only then, separately: verify the form's collection and processing, update the policy wording about the form, and set `contactFormEnabled = true` in `lib/contact-status.ts`

## Previewing the drafts
Run `npm run dev` and open /privacy-policy and /terms, or push a branch other than `main` and open its Vercel preview.
The live site shows a short "being finalised" notice until approval.
