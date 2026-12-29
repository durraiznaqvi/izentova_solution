import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { industries } from "@/data/solutions";

export default function Industries() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="By sector" title="Typical situations">
          Each has its own constraints, and the work is planned around them.
        </SectionHead>
        <Reveal>
          <ul className="hairline sm:grid-cols-2">
            {industries.map((ind) => (
              <li key={ind.name} className="px-7 py-8">
                <h3 className="mb-3 text-[18px]">{ind.name}</h3>
                <dl className="space-y-3 text-[14.5px] text-[var(--muted)]">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--green)]">Situation</dt>
                    <dd>{ind.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--green)]">What we can do</dt>
                    <dd>{ind.capability}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
