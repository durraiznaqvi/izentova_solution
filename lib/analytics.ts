/** Google Analytics 4, loaded only with a configured ID and the visitor's consent. */
export const gaId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "")
  ? (process.env.NEXT_PUBLIC_GA_ID as string)
  : "";

export const consentKey = "iz-analytics";
export const consentEvent = "iz-consent-open";

/** Does nothing until analytics has loaded. Never pass names, emails or message text. */
export function track(event: string, params: Record<string, string> = {}) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, params);
}
