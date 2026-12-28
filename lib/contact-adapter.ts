import type { ContactValues, FieldErrors } from "@/lib/contact-schema";

export type ContactPayload = ContactValues & {
  /** Honeypot: people never see this field, so it must stay empty. */
  website: string;
  /** Both stay the same across retries of one enquiry, so it cannot be emailed twice. */
  submissionId: string;
  submittedAt: number;
  /** Milliseconds the form was open before it was sent. */
  elapsed: number;
};

export type ContactResult =
  | { ok: true }
  | { ok: false; error?: string; fields?: FieldErrors };

export async function submitContactForm(payload: ContactPayload): Promise<ContactResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });
    const body = await res.json();
    // only an explicit confirmation counts as success
    if (res.ok && body?.ok === true) return { ok: true };
    return { ok: false, error: body?.error, fields: body?.fields };
  } catch {
    return { ok: false };
  }
}
