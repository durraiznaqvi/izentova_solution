import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import Stage from "@/components/three/Stage";
import SectionHead from "@/components/ui/SectionHead";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import { solutions } from "@/data/solutions";

/** Three cards, then two centred (desktop); two columns (tablet); one (mobile). */
const place = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2 lg:col-start-2",
  "md:col-span-2 md:w-[calc(50%-12px)] md:justify-self-center lg:w-auto lg:justify-self-stretch",
];

export default function ServiceCards({ intro = true }: { intro?: boolean }) {
  return (
    <section id="solutions" className="section section-soft">
      <div className="wrap">
        {intro && (
          <SectionHead eyebrow="What we do" title="Our solutions">
            Five disciplines, from network infrastructure to artificial intelligence, security and
            strategy.
          </SectionHead>
        )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {solutions.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08} className={place[i]}>
              <TiltCard>
                <div className="service-visual">
                  <span className="service-number" aria-hidden="true">{s.index}</span>
                  <Stage kind={s.visual} label={`3D illustration of ${s.name}`} className="h-[264px] w-full" />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 sm:px-7">
                  <span className="service-badge">
                    <SolutionGlyph type={s.visual} className="h-6 w-6" />
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.copy}</p>
                  <ul className="service-chips" aria-label={`${s.name} capabilities`}>
                    {s.pageCapabilities.map((c) => (
                      <li key={c} className="tag">{c}</li>
                    ))}
                  </ul>
                  <Link href={s.slug} className="service-link" aria-label={`Explore Details: ${s.name}`}>
                    Explore Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
