/**
 * Publication switch for the Privacy Policy and Terms of Service.
 * Keep false until the checklist in docs/legal/APPROVAL_CHECKLIST.md is complete.
 */
export const legalApproved: boolean = false;

/** The date the approved text is published, for example "15 January 2027". Never fill in early. */
export const legalLastUpdated: string = "";

/**
 * Drafts are readable in local development and Vercel preview deployments only.
 * The live site shows a short holding notice until the text is approved.
 */
export const showLegalText =
  legalApproved || process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview" || process.env.SHOW_LEGAL_DRAFTS === "1";
