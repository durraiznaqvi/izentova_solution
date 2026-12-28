import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import PageHero from "@/components/sections/PageHero";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMetadata(`${p.title} case study`, p.summary, `/case-studies/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const phone = project.layout === "phone";

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: project.title },
        ]}
        label={`${project.category} · Case study`}
        title={project.title}
        sub={`${project.tagline.replace(/\.$/, "")}. ${project.intro}`}
        action="Start a project"
      />

      <section className="section">
        <div className="wrap">
          <dl className="hairline grid sm:grid-cols-2 lg:grid-cols-4">
            {project.facts.map((f) => (
              <div key={f.label} className="p-6">
                <dt className="eyebrow !text-[11.5px]">{f.label}</dt>
                <dd className="mt-2 text-[15px] font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link mt-6"
          >
            {project.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <div className={phone ? "mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4" : "mt-10 grid gap-6 md:grid-cols-2"}>
            {project.shots.map((s, i) => (
              <figure key={s.src} className={!phone && i === 0 ? "md:col-span-2" : undefined}>
                <Image
                  src={s.src}
                  alt={`${project.title}: ${s.alt}`}
                  width={s.w}
                  height={s.h}
                  sizes={phone ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="h-auto w-full rounded-2xl border border-[var(--line)]"
                />
                <figcaption className="mt-2 text-[13px] text-[var(--muted)]">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <h2 className="display h2 mb-10">How it came together</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {(["problem", "approach", "outcome"] as const).map((key) => (
              <div key={key} className="card">
                <h3 className="capitalize">{key}</h3>
                <p className="!mb-0">{project[key]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
