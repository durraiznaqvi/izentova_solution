import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { projects } from "@/data/projects";

export default function CaseStudies({ intro = true }: { intro?: boolean }) {
  return (
    <section className="section section-soft">
      <div className="wrap">
        {intro && (
          <SectionHead eyebrow="Our work" title="Websites and apps we have built">
            Projects from our software and digital development service.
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

      </div>
    </section>
  );
}
