import Link from "next/link";
import Logo from "@/components/ui/Logo";
import ConsentSettings from "@/components/analytics/ConsentSettings";
import { solutions } from "@/data/solutions";
import { site } from "@/lib/site";

const company = [
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const heading = "mb-4 !text-white text-[11.5px] font-semibold uppercase tracking-[0.16em]";
const item = "text-sm text-[#c9ddd0] transition-colors hover:text-[var(--accent-on-deep)]";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--deep)] pb-24 pt-[72px] text-[#c9ddd0]">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-20 -top-40 w-[460px] opacity-[0.05]"
      >
        <circle cx="200" cy="200" r="160" fill="none" stroke="#fff" strokeWidth="28" strokeDasharray="754 251" transform="rotate(35 200 200)" />
      </svg>

      <div className="wrap relative">
        <div className="mb-8 grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Izentova Solutions, home" className="inline-block">
              <Logo tone="light" className="h-12" />
            </Link>
            <p className="mt-5 max-w-[280px] text-sm text-[#b4cdbd]">
              {site.tagline} Telecommunications, artificial intelligence, IT, cybersecurity,
              consulting and project coordination from one technology partner in {site.city}, {site.country}.
            </p>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`${item} mt-5 inline-block`}>
                LinkedIn
              </a>
            )}
          </div>

          <div>
            <h2 className={heading}>Company</h2>
            <ul className="space-y-2.5">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={item}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Solutions</h2>
            <ul className="space-y-2.5">
              {solutions.map((s) => (
                <li key={s.id}>
                  <Link href={s.slug} className={item}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="space-y-2.5">
              <li><a href={`mailto:${site.email}`} className={item}>{site.email}</a></li>
              <li><a href={site.phoneHref} className={item}>{site.phone}</a></li>
              <li>
                <address className="text-sm not-italic text-[#c9ddd0]">
                  {site.address.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
                {site.mapUrl && (
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={item}>View on map</a>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#a7c4b1]">
          <p>© {new Date().getFullYear()} Izentova Solutions. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <ConsentSettings />
          </div>
        </div>
      </div>
    </footer>
  );
}
