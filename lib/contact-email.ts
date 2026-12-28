import type { ContactValues } from "@/lib/contact-schema";
import { site } from "@/lib/site";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function enquiryEmail(v: ContactValues, id: string, sentAt: Date) {
  const when = `${new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Riyadh",
  }).format(sentAt)} (Riyadh) · ${sentAt.toISOString()}`;

  const rows: [string, string][] = [
    ["Full Name", v.name],
    ["Business Email", v.email],
    ["Company", v.company],
    ["Phone", v.phone || "Not provided"],
    ["Country", v.country || "Not provided"],
    ["Interested Service", v.service],
  ];

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px;background:#F4F8F5;font-family:Arial,Helvetica,sans-serif;color:#171B18">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DCE8DF;border-radius:12px;overflow:hidden">
<tr><td style="background:#165D31;padding:24px 28px;color:#FFFFFF">
<div style="font-size:13px;letter-spacing:.08em;color:#CDE8D6">IZENTOVA SOLUTIONS</div>
<div style="font-size:22px;font-weight:bold;margin-top:6px">New website enquiry</div>
</td></tr>
<tr><td style="padding:12px 28px 4px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px">
${rows
  .map(
    ([k, value]) =>
      `<tr><td style="padding:11px 0;border-bottom:1px solid #EAF3ED;color:#6B756E;width:150px;vertical-align:top">${k}</td><td style="padding:11px 0;border-bottom:1px solid #EAF3ED;font-weight:bold;word-break:break-word">${escape(value)}</td></tr>`
  )
  .join("\n")}
</table></td></tr>
<tr><td style="padding:16px 28px 24px">
<div style="font-size:14px;color:#6B756E;margin-bottom:8px">Message</div>
<div style="background:#F4F8F5;border-left:3px solid #165D31;border-radius:6px;padding:14px 16px;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word">${escape(v.message).replace(/\n/g, "<br>")}</div>
</td></tr>
<tr><td style="background:#EAF3ED;padding:14px 28px;font-size:12px;color:#104523">
Submitted ${escape(when)}<br>Reference ${escape(id)}<br>Reply to this email to answer the sender.
</td></tr>
</table></body></html>`;

  const text = [
    "New website enquiry",
    "",
    ...rows.map(([k, value]) => `${k}: ${value}`),
    "",
    "Message:",
    v.message,
    "",
    `Submitted: ${when}`,
    `Reference: ${id}`,
  ].join("\n");

  return { to: site.email, subject: `New Website Enquiry – ${v.service}`, html, text };
}
