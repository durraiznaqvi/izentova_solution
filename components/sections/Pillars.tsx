import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Stage from "@/components/three/Stage";
import FocusIcon from "@/components/ui/FocusIcon";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import DeliveryModel from "@/components/visualizations/DeliveryModel";
import NetworkDiagram from "@/components/visualizations/NetworkDiagram";
import ProjectShots from "@/components/visualizations/ProjectShots";
import StructureDiagram from "@/components/visualizations/StructureDiagram";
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

/** The four divisions in the approved order, each with its own layout. */
export default function Pillars() {
  const [coordination, digital, construction, telecom] = solutions;
  return (
    <div id="services">
      {/* 01: who does what, beside the capability list */}
      <section className="section" aria-label={coordination.name}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <Head s={coordination} />
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {coordination.areas.map((a) => (
                <li key={a.id} className="border-l-2 border-[var(--green)] pl-3 text-[14.5px] font-semibold">{a.label}</li>
              ))}
            </ul>
            <Explore s={coordination} />
          </Reveal>
          <Reveal delay={0.1}><DeliveryModel /></Reveal>
        </div>
      </section>

      {/* 02: screens from our work above a grid of the ten capabilities */}
      <section className="section section-soft" aria-label={digital.name}>
        <div className="wrap">
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Head s={digital} />
              <Explore s={digital} />
            </div>
            <ProjectShots />
          </Reveal>
          <Reveal>
            <ul className="hairline mt-12 sm:grid-cols-2 lg:grid-cols-5">
              {digital.areas.map((a) => (
                <li key={a.id}>
                  <Link href={`${digital.slug}#${a.id}`} className="flex h-full items-center gap-3 px-5 py-5 text-[14.5px] font-semibold">
                    <FocusIcon area={`${digital.id}/${a.id}`} bare />
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 03: building section with the six trades numbered */}
      <section className="section" aria-label={construction.name}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal className="lg:order-2">
            <Head s={construction} />
            <Explore s={construction} />
          </Reveal>
          <Reveal delay={0.1} className="lg:order-1"><StructureDiagram /></Reveal>
        </div>
      </section>

      {/* 04: deep green band with the network model */}
      <section className="section deep" aria-label={telecom.name}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Head s={telecom} />
            <ul className="mt-8 border-t border-white/15">
              {telecom.areas.map((a) => (
                <li key={a.id} className="border-b border-white/15 py-3 text-[15px] font-semibold text-white">{a.label}</li>
              ))}
            </ul>
            <Explore s={telecom} />
          </Reveal>
          <Reveal delay={0.1} className="art rounded-[24px] p-3">
            <Stage kind="net-map" label="3D map of telecom masts joined by network links" className="aspect-[1/0.94] w-full" fallback={<NetworkDiagram />} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
