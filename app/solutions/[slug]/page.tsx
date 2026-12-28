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
import JsonLd from "@/components/seo/JsonLd";
import FaqList from "@/components/ui/FaqList";
import Button from "@/components/ui/Button";
import { serviceContent } from "@/data/service-content";
import { site } from "@/lib/site";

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
  const c = serviceContent[slug];
  return s && c ? pageMetadata(c.title, c.description, s.slug) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.id === slug);
  if (!solution) notFound();
  const content = serviceContent[solution.id];

  const areas = solutionsMenu.find((c) => c.href === solution.slug)?.links ?? [];

  const isCoordination = solution.id === "project-resource-coordination";
  const shortName =
    solution.id === "it-solutions" ? "IT" : solution.name.toLowerCase().replace("artificial intelligence", "AI");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: solution.name,
          description: content.description,
          url: `${site.url}${solution.slug}`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: { "@type": "Country", name: site.country },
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

      <section className="section">
        <div className="wrap">
          <div className="max-w-[760px]">
            <h2 className="display h2">{content.heading}</h2>
            {content.intro.map((p) => (
              <p key={p} className="mt-5 text-[15.5px] text-[var(--muted)]">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Focus areas" title={isCoordination ? "Our services" : "What we deliver"}>
            {isCoordination
              ? "Seven services, delivered through specialized third-party service providers."
              : "Every engagement begins with the outcome you need, then works backward through architecture, integration and operations."}
          </SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => {
              const id = area.href.split("#")[1];
              return (
                <div key={id} id={id} className={`card card-hover target:!border-[var(--accent-on-deep)] target:!bg-[var(--mint)]${areas.length % 3 === 1 ? " last:lg:col-span-3" : ""}${areas.length % 2 === 1 ? " last:sm:max-lg:col-span-2" : ""}`}>
                  <FocusIcon area={`${solution.id}/${id}`} />
                  <h3>{area.label}</h3>
                  <p className="!mb-0">{focusAreas[solution.id]?.[id]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {content.approach ? (
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="How we work" title="Our approach">
              Five stages, from the first plan to regular reporting.
            </SectionHead>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {content.approach.map((step, i) => (
                <li key={step} className="card last:sm:max-lg:col-span-2">
                  <span className="display mb-4 block text-[28px] leading-none text-[var(--green)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="!mb-0 !text-[17px]">{step}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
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
  
          </div>
        </section>
      )}

      {content.applications && (
        <section className="section section-soft">
          <div className="wrap">
            <h2 className="display h2 mb-10">{content.applicationsHeading}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {content.applications.map((a) => (
                <div key={a.sector} className="card">
                  <h3>{a.sector}</h3>
                  <p className="!mb-0">{a.use}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              <Link href="/industries" className="arrow-link">Technology solutions by industry</Link>
            </p>
          </div>
        </section>
      )}

      <section className={content.applications ? "section" : "section section-soft"}>
        <div className="wrap">
          {content.faqs && (
            <div className="mb-16">
              <h2 className="display h2 mb-8">{content.questionsHeading}</h2>
              <FaqList items={content.faqs} name={`faq-${solution.id}`} />
            </div>
          )}

          <h2 className="mb-6 text-xl">Related services</h2>
          <div className={`grid gap-6 ${content.related.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
            {content.related.map((r) => (
              <Link key={r.slug} href={`/solutions/${r.slug}`} className="card card-hover">
                <h3>{r.anchor}</h3>
                <p className="!mb-0">{r.why}</p>
              </Link>
            ))}
          </div>
          <p className="mt-10">
            <Button href="/contact">{isCoordination ? "Discuss your requirements" : `Discuss your ${shortName} project`}</Button>
          </p>
        </div>
      </section>

      {isCoordination ? (
        <CTASection title="Need support coordinating your next project?" text="Contact Izentova to discuss your requirements." />
      ) : (
        <CTASection />
      )}
    </>
  );
}
