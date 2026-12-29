import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import type { Block, LegalDoc } from "@/data/legal";
import { legalApproved, legalLastUpdated, showLegalText } from "@/lib/legal";
import { site } from "@/lib/site";

const link = "font-semibold text-[var(--green)] underline underline-offset-4 hover:text-[var(--deep)]";

/** Turns email addresses, the policy path and [[items to confirm]] into readable markup. */
function rich(text: string): ReactNode[] {
  return text.split(/(\[\[[^\]]+\]\]|contact@izentova\.com|\/privacy-policy)/).map((part, i) => {
    if (part.startsWith("[["))
      return (
        <mark key={i} className="rounded bg-[#fff1c2] px-1.5 py-0.5 text-[0.86em] font-medium text-[#5c4300]">
          To confirm: {part.slice(2, -2)}
        </mark>
      );
    if (part === site.email) return <a key={i} href={`mailto:${part}`} className={link}>{part}</a>;
    if (part === "/privacy-policy") return <Link key={i} href={part} className={link}>izentova.com/privacy-policy</Link>;
    return part;
  });
}

function render(block: Block, i: number) {
  if (typeof block === "string") return <p key={i}>{rich(block)}</p>;
  if ("list" in block)
    return (
      <ul key={i} className="list-disc space-y-2 pl-5 marker:text-[var(--green)]">
        {block.list.map((item) => <li key={item}>{rich(item)}</li>)}
      </ul>
    );
  return (
    <div key={i} className="rounded-[var(--radius)] border border-[var(--line)] border-l-[3px] border-l-[var(--green)] bg-[var(--soft)] p-5 sm:p-6">
      <p>{rich(block.panel)}</p>
    </div>
  );
}

export default function LegalPage({ doc, other }: { doc: LegalDoc; other: { label: string; href: string } }) {
  const toc = (
    <ol className="space-y-1">
      {doc.sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="flex gap-3 rounded-md py-1.5 text-sm text-[var(--ink)] hover:text-[var(--green)]">
            <span aria-hidden="true" className="w-5 shrink-0 tabular-nums text-[var(--green)]">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="pb-24 pt-10">
      <div className="wrap">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: doc.title }]} />
        <header className="border-b border-[var(--line)] pb-10">
          <p className="eyebrow">Legal</p>
          <h1 className="display h1 mt-4">{doc.title}</h1>
          {showLegalText && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{doc.intro}</p>}
          {legalApproved && legalLastUpdated && <p className="mt-4 text-sm text-[var(--muted)]">Last updated: {legalLastUpdated}</p>}
          {showLegalText && !legalApproved && (
            <p className="mt-6 inline-block rounded-[var(--radius-sm)] border border-[#e6cf85] bg-[#fff8e1] px-4 py-3 text-sm font-semibold text-[#5c4300]">
              Draft for legal review. Not approved and not in effect.
            </p>
          )}
        </header>

        {showLegalText ? (
          <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
            <nav aria-label="On this page" className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:max-h-[calc(100vh-var(--header-h)-48px)] lg:self-start lg:overflow-y-auto">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">On this page</h2>
              {toc}
            </nav>
            <div className="max-w-[720px]">
              {doc.sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="border-b border-[var(--line)] py-9 first:pt-0">
                  <span aria-hidden="true" className="text-sm font-semibold tabular-nums tracking-wider text-[var(--green)]">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${s.id}-title`} className="display mt-1 text-2xl text-[var(--deep)]">{s.title}</h2>
                  <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[var(--ink)]">{s.blocks.map(render)}</div>
                </section>
              ))}
              <p className="mt-9"><Link href={other.href} className={link}>Read our {other.label}</Link></p>
            </div>
          </div>
        ) : (
          <div className="mt-10 max-w-[720px] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--soft)] p-6 sm:p-9">
            <h2 className="display text-2xl text-[var(--deep)]">This page is being finalised</h2>
            <p className="mt-4 text-[15px]">
              Our {doc.title} is under review and will be published here. For questions in the meantime, email{" "}
              <a href={`mailto:${site.email}`} className={link}>{site.email}</a>.
            </p>
            <p className="mt-5 text-[15px]"><Link href={other.href} className={link}>{other.label}</Link></p>
          </div>
        )}
      </div>
    </article>
  );
}
