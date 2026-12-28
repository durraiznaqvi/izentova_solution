import Breadcrumb from "@/components/ui/Breadcrumb";
import { gaId } from "@/lib/analytics";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy Policy", "How Izentova Solutions handles information collected through izentova.com, including contact enquiries.", "/privacy");

const sections = [
  {
    title: "1. Overview",
    body: "This page outlines the structure Izentova Solutions will use to explain what information is collected through this website, how it is used, and the choices available to visitors. [Placeholder — replace with counsel-reviewed policy language before launch.]",
  },
  {
    title: "2. Information we collect",
    body: "[Placeholder] Categories such as contact form submissions, analytics data and cookies will be described here once finalized.",
  },
  {
    title: "3. How information is used",
    body: "[Placeholder] Purposes such as responding to inquiries, improving the website and legal compliance will be described here.",
  },
  {
    title: "4. Data sharing",
    body: "[Placeholder] Any third parties information may be shared with (e.g. hosting providers, analytics tools) will be listed here.",
  },
  {
    title: "5. Your rights",
    body: "[Placeholder] Applicable rights under relevant data protection regulations will be described here.",
  },
  ...(gaId
    ? [
        {
          title: "Analytics cookies",
          body: "With your consent, this website uses Google Analytics to measure page visits and actions such as sending the contact form. It sets cookies and processes usage data on Google's servers. Nothing you type into the form is sent to it. You can decline, or change your choice at any time using Cookie settings at the foot of the page.",
        },
      ]
    : []),
  {
    title: "6. Contact",
    body: "Questions about this policy can be sent to contact@izentova.com.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="pb-24 pt-10">
      <div className="wrap">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
        <div className="max-w-3xl">
          <h1 className="display h1">Privacy Policy</h1>
          <p className="mt-4 text-sm text-[var(--muted)]">
            This is a placeholder structure, not final legal copy. Last updated: unset.
          </p>
          <div className="mt-10 space-y-9 border-t border-[var(--line)] pt-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-lg">{s.title}</h2>
                <p className="mt-3 text-[15px] text-[var(--muted)]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
