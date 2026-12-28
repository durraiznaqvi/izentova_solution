import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { industries } from "@/data/solutions";

export default function Industries({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow={detailed ? "By sector" : "Industries"}
          title={detailed ? "Challenges we design for" : "Industries we serve"}
        >
          Every sector carries its own constraints, regulations and technical debt. Our approach
          adapts to them.
        </SectionHead>
        <Reveal>
          <ul className={`hairline sm:grid-cols-2 ${detailed ? "" : "lg:grid-cols-4"}`}>
            {industries.map((ind) => (
              <li key={ind.name} className="px-7 py-8">
                <h3 className="mb-3 text-[18px]">{ind.name}</h3>
                {detailed ? (
                  <dl className="space-y-3 text-[14.5px] text-[var(--muted)]">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--green)]">Challenge</dt>
                      <dd>{ind.challenge}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--green)]">Capability</dt>
                      <dd>{ind.capability}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-sm text-[var(--muted)]">{ind.capability}</p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
