import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Stage from "@/components/three/Stage";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import AiFlow from "@/components/visualizations/AiFlow";
import DeliveryModel from "@/components/visualizations/DeliveryModel";
import NetworkDiagram from "@/components/visualizations/NetworkDiagram";
import ProjectShots from "@/components/visualizations/ProjectShots";
import { solutions, type Solution } from "@/data/solutions";

function Head({ s }: { s: Solution }) {
  return (
    <>
      <p className="flex items-center gap-4">
        <span className="display text-[52px] leading-none text-[var(--accent,var(--green))]" aria-hidden="true">{s.index}</span>
        <span className="pillar-icon"><SolutionGlyph type={s.visual} className="h-6 w-6" /></span>
      </p>
      <h2 className="display h2 mt-5">{s.name}</h2>
      <p className="mt-4 max-w-[520px] text-[16px] text-[var(--muted)]">{s.copy}</p>
    </>
  );
}

function Explore({ s }: { s: Solution }) {
  return (
    <Link href={s.slug} className="arrow-link mt-7" aria-label={`Explore Service: ${s.name}`}>
      Explore Service <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** The four services. Telecommunications and coordination lead with full-width sections. */
export default function Pillars() {
  const [telecom, coordination, software, ai] = solutions;
  return (
    <div id="services">
      <section className="section deep" aria-label={telecom.name}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Head s={telecom} />
            <ul className="mt-8 border-t border-white/15">
              {telecom.highlights.map((h) => (
                <li key={h} className="border-b border-white/15 py-3 text-[15px] font-semibold text-white">{h}</li>
              ))}
            </ul>
            <Explore s={telecom} />
          </Reveal>
          <Reveal delay={0.1} className="art rounded-[24px] p-3">
            <Stage kind="net-map" label="3D map of telecom masts joined by network links" className="aspect-[1/0.94] w-full" fallback={<NetworkDiagram />} />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label={coordination.name}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal className="lg:order-2">
            <Head s={coordination} />
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {coordination.highlights.map((h) => (
                <li key={h} className="border-l-2 border-[var(--green)] pl-3 text-[14.5px] font-semibold">{h}</li>
              ))}
            </ul>
            <Explore s={coordination} />
          </Reveal>
          <Reveal delay={0.1} className="lg:order-1"><DeliveryModel /></Reveal>
        </div>
      </section>

      <section className="section section-soft" aria-label="Software and AI services">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-12">
          {[software, ai].map((s) => (
            <Reveal key={s.id} className="flex flex-col items-start border-t-2 border-[var(--green)] pt-8">
              <Head s={s} />
              <ul className="my-7 flex flex-wrap gap-2">
                {s.highlights.map((h) => <li key={h} className="tag">{h}</li>)}
              </ul>
              <div className="mt-auto w-full">{s === software ? <ProjectShots /> : <AiFlow />}</div>
              <Explore s={s} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
