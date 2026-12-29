import { createHash } from "node:crypto";
import { enquiryEmail } from "@/lib/contact-email";
import { contactFormEnabled } from "@/lib/contact-status";
import { clean, validate, type ContactValues } from "@/lib/contact-schema";
import { securityLog } from "@/lib/security-log";
import { site } from "@/lib/site";

const MAX_BODY = 32 * 1024; // bytes; fits a 5,000 character message in any script
const WINDOW = 10 * 60 * 1000;
const PER_VISITOR = 5; // accepted enquiries per visitor per window
const ATTEMPTS = 30; // requests of any kind, including rejected ones
const EVERYONE = 30; // accepted enquiries from all visitors together
const MAX_KEYS = 5000;
const READ_TIMEOUT = 10_000;
const MIN_FILL = 2500; // nobody completes six fields faster than this

/*
 * Kept in memory: enough for one server, and a first line of defence on serverless
 * hosts, where each instance counts separately.
 */
const hits = new Map<string, number[]>();
const recent = new Map<string, { at: number; sent: Promise<boolean> }>();

const fail = (status: number, extra: object = {}) =>
  Response.json({ ok: false, ...extra }, { status, headers: { "Cache-Control": "no-store" } });
const done = () => Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });

function limited(key: string, max: number, now: number) {
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  const over = list.length >= max;
  if (!over) list.push(now);
  hits.set(key, list);
  return over;
}

function prune(now: number) {
  // drop the oldest counters only, so flooding cannot reset everyone's limit
  for (const key of hits.keys()) {
    if (hits.size <= MAX_KEYS) break;
    if (key !== "all") hits.delete(key);
  }
  for (const [key, entry] of recent) if (now - entry.at > WINDOW) recent.delete(key);
}

/**
 * The visitor's address, or null when it cannot be trusted. Forwarding headers can be
 * typed by anyone unless a proxy we control overwrites them: Vercel does, and on other
 * hosts set TRUST_PROXY=1 only if the proxy sets x-real-ip.
 */
function clientIp(req: Request) {
  if (!process.env.VERCEL && process.env.TRUST_PROXY !== "1") return null;
  return req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? null;
}

/** Cross-site request forgery guard: only our own pages may post here. */
function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host || req.headers.get("sec-fetch-site") === "cross-site") return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Reads the body but stops as soon as it is too large, whatever Content-Length claims. */
async function readBody(req: Request) {
  if (Number(req.headers.get("content-length")) > MAX_BODY) return null;
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  // a body that trickles in is cut off rather than holding the request open
  const timer = setTimeout(() => reader.cancel().catch(() => {}), READ_TIMEOUT);
  try {
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      size += value.byteLength;
      if (size > MAX_BODY) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    clearTimeout(timer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function send(values: ContactValues, id: string, sentAt: Date) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) {
    console.error("[contact] RESEND_API_KEY or CONTACT_FROM_EMAIL is not set; enquiry not sent", id);
    return false;
  }
  const { to, subject, html, text } = enquiryEmail(values, id, sentAt);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact-${id}`,
      },
      body: JSON.stringify({ from, to: [to], reply_to: values.email, subject, html, text }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    const body = (await res.json().catch(() => null)) as { id?: string; name?: string } | null;
    if (res.ok && body?.id) {
      console.info("[contact] accepted by Resend", id, body.id);
      return true;
    }
    console.error("[contact] Resend rejected the email", id, res.status, body?.name);
  } catch (error) {
    console.error("[contact] could not reach Resend", id, error instanceof Error ? error.message : error);
  }
  return false;
}

async function handle(req: Request, ip: string | null) {
  const reject = (status: number, reason: string, extra: object = {}) => {
    securityLog("contact_rejected", ip, { reason, status });
    return fail(status, extra);
  };

  const now = Date.now();
  prune(now);
  if (ip && limited(`try:${ip}`, ATTEMPTS, now)) return reject(429, "too_many_attempts");
  if (!sameOrigin(req)) return reject(403, "cross_origin");
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return reject(415, "content_type");

  const raw = await readBody(req);
  if (raw === null) return reject(413, "too_large");
  let input: Record<string, unknown>;
  try {
    input = JSON.parse(raw);
    if (!input || typeof input !== "object" || Array.isArray(input)) return reject(400, "not_an_object");
  } catch {
    return reject(400, "bad_json");
  }

  // spam traps: the same vague answer either way, and never a false "received"
  if (input.website) return reject(400, "honeypot");
  if (typeof input.elapsed !== "number" || input.elapsed < MIN_FILL) return reject(400, "too_fast");

  const values = clean(input);
  const fields = validate(values);
  if (Object.keys(fields).length) return reject(400, "invalid_fields", { fields });

  // the same enquiry again: answer with the first attempt's outcome, send nothing new
  const print = createHash("sha256").update(JSON.stringify(values)).digest("hex");
  const earlier = recent.get(print);
  if (earlier) return (await earlier.sent) ? done() : fail(502);

  if ((ip && limited(`ip:${ip}`, PER_VISITOR, now)) || limited("all", EVERYONE, now))
    return reject(429, "rate_limit", {
      error: `Too many messages in a short time. Please try again later or email ${site.email} directly.`,
    });

  const id =
    typeof input.submissionId === "string" && /^[0-9a-f-]{36}$/i.test(input.submissionId)
      ? input.submissionId
      : crypto.randomUUID();
  // a retry must be byte-for-byte the same email, so the form keeps its first time (if plausible)
  const at = typeof input.submittedAt === "number" && Math.abs(now - input.submittedAt) < WINDOW ? input.submittedAt : now;
  // the text is part of the key, so an edited retry is a new email to Resend
  const sent = send(values, `${id}-${print.slice(0, 12)}`, new Date(at));
  recent.set(print, { at: now, sent });
  if (await sent) return done();
  recent.delete(print); // a failed attempt may be retried
  return fail(502);
}

export async function POST(req: Request) {
  // while the form is off nothing is read, logged, stored or emailed
  if (!contactFormEnabled)
    return fail(503, { error: `The contact form is temporarily unavailable. Please email ${site.email}.` });

  const ip = clientIp(req);
  try {
    return await handle(req, ip);
  } catch (error) {
    // details stay on the server
    securityLog("contact_error", ip, { reason: error instanceof Error ? error.name : "unknown" });
    return fail(500);
  }
}
