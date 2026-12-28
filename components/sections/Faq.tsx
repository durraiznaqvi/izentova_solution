import { Plus } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { faqs } from "@/data/solutions";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Common questions">
          Get in touch for anything not covered here.
        </SectionHead>
        <Reveal className="max-w-[820px]">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-[var(--line)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-1 py-6 font-[family-name:var(--f-head)] text-[16.5px] font-semibold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-[660px] px-1 pb-6 text-[14.5px] text-[var(--muted)]">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
