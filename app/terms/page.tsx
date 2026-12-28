import Breadcrumb from "@/components/ui/Breadcrumb";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms of Service", "Terms that apply to visitors using izentova.com, the website of Izentova Solutions in Riyadh.", "/terms");

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "[Placeholder — replace with counsel-reviewed terms before launch.] By accessing this website, visitors agree to the terms that will be defined here.",
  },
  {
    title: "2. Use of the website",
    body: "[Placeholder] Permitted and prohibited uses of the website and its content will be described here.",
  },
  {
    title: "3. Intellectual property",
    body: "[Placeholder] Ownership of Izentova Solutions branding, content and trademarks will be described here.",
  },
  {
    title: "4. Disclaimers",
    body: "[Placeholder] Standard disclaimers regarding the accuracy and availability of website content will be described here.",
  },
  {
    title: "5. Limitation of liability",
    body: "[Placeholder] Applicable limitations of liability will be described here.",
  },
  {
    title: "6. Governing law",
    body: "[Placeholder] Governing jurisdiction will be specified here once determined.",
  },
  {
    title: "7. Contact",
    body: "Questions about these terms can be sent to contact@izentova.com.",
  },
];

export default function TermsPage() {
  return (
    <section className="pb-24 pt-10">
      <div className="wrap">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
        <div className="max-w-3xl">
          <h1 className="display h1">Terms of Service</h1>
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
