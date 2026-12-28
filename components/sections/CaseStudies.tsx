import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Stage from "@/components/three/Stage";
import SolutionDiagram from "@/components/visualizations/SolutionDiagram";
import { caseStudies } from "@/data/solutions";
import { projects } from "@/data/projects";

const art = {
  ai: { model: "ai-core", flat: "neural", label: "3D neural network rising from a processor" },
  telecom: { model: "net-map", flat: "network", label: "3D telecom masts joined by live network links" },
  security: { model: "defense", flat: "security", label: "3D shield above layered defences around a protected core" },
} as const;

export default function CaseStudies({ intro = true }: { intro?: boolean }) {
  return (
    <section className="section section-soft">
      <div className="wrap">
        {intro && (
          <SectionHead eyebrow="Our work" title="Selected impact">
            Websites and apps we have designed and built, from first concept to launch.
          </SectionHead>
        )}
        {!intro && <h2 className="sr-only">Website and app projects</h2>}
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link href={`/case-studies/${p.slug}`} className="card !p-0">
                <Image
                  src={p.card.src}
                  alt={p.card.alt}
                  width={960}
                  height={600}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="h-auto w-full border-b border-[var(--line)]"
                />
                <span className="flex flex-1 flex-col p-6">
                  <span className="eyebrow !text-[11.5px] !tracking-[0.08em]">{p.category}</span>
                  <h3 className="mt-2.5">{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="arrow-link mt-auto">
                    View case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <h3 className="mb-6 mt-14 text-xl">More engagement areas</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <Link href="/contact" className="card !p-0">
                <span className="art block aspect-[4/3] border-x-0 border-t-0">
                  <Stage
                    kind={art[c.art].model}
                    label={art[c.art].label}
                    className="h-full w-full"
                    fallback={<span className="block h-full p-6"><SolutionDiagram type={art[c.art].flat} /></span>}
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="eyebrow !text-[11.5px] !tracking-[0.08em]">{c.category}</span>
                  <h3 className="mt-2.5">{c.title}</h3>
                  <p>{c.summary}</p>
                  <span className="arrow-link mt-auto">
                    Request details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
