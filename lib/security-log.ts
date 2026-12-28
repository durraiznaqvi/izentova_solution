import { createHash, randomBytes } from "node:crypto";

// a new salt per process: repeat offenders can be correlated, addresses cannot be recovered later
const salt = randomBytes(16);

/** One JSON line per security event. Never pass form content, keys or raw addresses. */
export function securityLog(event: string, ip: string | null, detail: Record<string, string | number> = {}) {
  const client = ip ? createHash("sha256").update(salt).update(ip).digest("hex").slice(0, 12) : "unknown";
  console.warn(JSON.stringify({ type: "security", event, client, at: new Date().toISOString(), ...detail }));
}
