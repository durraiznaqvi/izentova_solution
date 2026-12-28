import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import SectionHead from "@/components/ui/SectionHead";
import FocusIcon from "@/components/ui/FocusIcon";
import Stage from "@/components/three/Stage";
import { focusAreas, solutions } from "@/data/solutions";
import { solutionsMenu } from "@/data/nav";
import { pageMetadata } from "@/lib/metadata";
import { jsonLd } from "@/lib/json-ld";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.id === slug);
  return s ? pageMetadata(s.name, s.metaDescription, s.slug) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.id === slug);
  if (!solution) notFound();

  const areas = solutionsMenu.find((c) => c.href === solution.slug)?.links ?? [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://izentova.com/" },
              { "@type": "ListItem", position: 2, name: "Solutions", item: "https://izentova.com/solutions" },
              { "@type": "ListItem", position: 3, name: solution.name },
            ],
          }),
        }}
      />
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.name },
        ]}
        label={solution.name}
        title={solution.heroHeadline.replace(/\.$/, "")}
        sub={solution.heroSub}
        action="Talk to an expert"
        visual={
          <div data-tilt className="art mx-auto w-full max-w-[480px] rounded-[24px] p-2">
            <Stage kind={solution.visual} label={`3D model representing ${solution.name}`} className="aspect-[1/0.9] w-full" />
          </div>
        }
      />

      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Focus areas" title="What we deliver">
            Every engagement begins with the outcome you need, then works backward through
            architecture, integration and operations.
          </SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => {
              const id = area.href.split("#")[1];
              return (
                <div key={id} id={id} className="card card-hover target:!border-[var(--accent-on-deep)] target:!bg-[var(--mint)]">
                  <FocusIcon area={`${solution.id}/${id}`} />
                  <h3>{area.label}</h3>
                  <p className="!mb-0">{focusAreas[solution.id]?.[id]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Capabilities" title="Full scope">
            Engineered, not templated: built to fit how your organization actually runs.
          </SectionHead>
          <Reveal>
            <ul className="hairline sm:grid-cols-2">
              {solution.pageCapabilities.map((cap) => (
                <li key={cap} className="flex items-center gap-3 px-6 py-5 text-[15px] font-semibold text-[var(--ink)]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--green)]" aria-hidden="true" />
                  {cap}
                </li>
              ))}
              {solution.pageCapabilities.length % 2 === 1 && <li aria-hidden="true" className="hidden sm:block" />}
            </ul>
          </Reveal>

          <h2 className="mb-4 mt-16 text-xl">Explore other solutions</h2>
          <div className="flex flex-wrap gap-3">
            {solutions.filter((s) => s.id !== solution.id).map((s) => (
              <Link key={s.id} href={s.slug} className="btn btn-ghost">{s.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
