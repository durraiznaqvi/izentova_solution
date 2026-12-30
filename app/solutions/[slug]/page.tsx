import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AiFlow from "@/components/visualizations/AiFlow";
import DeliveryModel from "@/components/visualizations/DeliveryModel";
import StructureDiagram from "@/components/visualizations/StructureDiagram";
import NetworkDiagram from "@/components/visualizations/NetworkDiagram";
import ProjectShots from "@/components/visualizations/ProjectShots";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import SectionHead from "@/components/ui/SectionHead";
import FocusIcon from "@/components/ui/FocusIcon";
import Stage from "@/components/three/Stage";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import FaqList from "@/components/ui/FaqList";
import Button from "@/components/ui/Button";
import { serviceContent } from "@/data/service-content";
import { site } from "@/lib/site";

const telecomPhotos = [
  { src: "/telecom/installation.webp", caption: "Telecom Survey & Installation", alt: "Antenna dish mounted on a telecom tower" },
  { src: "/telecom/tower.webp", caption: "Tower & Civil Infrastructure", alt: "Crane lifting a section of a telecom tower" },
  { src: "/telecom/integration.webp", caption: "Network Integration", alt: "Network equipment and cabling in a rack" },
  { src: "/telecom/cctv.webp", caption: "CCTV & Surveillance Systems", alt: "Dome security camera being installed" },
];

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

  const { areas } = solution;

  const isCoordination = solution.id === "project-resource-coordination";
  const isDigital = solution.id === "software-digital-development";
  const visual =
    solution.visual === "construction" ? (
      <div className="mx-auto w-full max-w-[480px]"><StructureDiagram /></div>
    ) : (
      <div data-tilt className="art mx-auto w-full max-w-[480px] rounded-[24px] p-2">
        <Stage
          kind={solution.visual === "software" ? "neural" : solution.visual}
          label={`3D model representing ${solution.name}`}
          className="aspect-[1/0.9] w-full"
          fallback={solution.visual === "coordination" ? <NetworkDiagram /> : undefined}
        />
      </div>
    );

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
          { label: "Services", href: "/solutions" },
          { label: solution.name },
        ]}
        label={solution.name}
        title={solution.heroHeadline.replace(/\.$/, "")}
        sub={solution.heroSub}
        action="Send an enquiry"
        visual={visual}
      />

      <section className="section">
        <div className="wrap">
          <div className={isCoordination || isDigital ? "grid items-start gap-10 lg:grid-cols-2 lg:gap-16" : ""}>
            <div className="max-w-[760px]">
              <h2 className="display h2">{content.heading}</h2>
              {content.intro.map((p) => (
                <p key={p} className="mt-5 text-[15.5px] text-[var(--muted)]">{p}</p>
              ))}
            </div>
            {isCoordination && <DeliveryModel />}
            {isDigital && <div className="space-y-8"><ProjectShots /><AiFlow /></div>}
          </div>
          {solution.id === "telecommunications" && (
            <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {telecomPhotos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={247}
                      height={309}
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="aspect-[4/5] w-full rounded-[20px] object-cover"
                    />
                    <figcaption className="mt-3 text-[13.5px] text-[var(--muted)]">{photo.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Focus areas" title="What we deliver">
            {isCoordination
              ? "Delivered through specialized third-party service providers."
              : "The scope of each engagement is agreed around what you need."}
          </SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => {
              const { id } = area;
              return (
                <div key={id} id={id} className={`card card-hover target:!border-[var(--accent-on-deep)] target:!bg-[var(--mint)]${areas.length % 3 === 1 ? " last:lg:col-span-3" : ""}${areas.length % 2 === 1 ? " last:sm:max-lg:col-span-2" : ""}`}>
                  <FocusIcon area={`${solution.id}/${id}`} />
                  <h3>{area.label}</h3>
                  <p className="!mb-0">{area.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="Our approach">
            Five stages, adjusted to the size of the work.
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
          {isDigital && (
            <p className="mt-8"><Link href="/case-studies" className="arrow-link">See our website and app projects</Link></p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-16">
            <h2 className="display h2 mb-8">{content.questionsHeading}</h2>
            <FaqList items={content.faqs} name={`faq-${solution.id}`} />
          </div>

          <h2 className="mb-6 text-xl">Related services</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {content.related.map((r) => (
              <Link key={r.slug} href={`/solutions/${r.slug}`} className="card card-hover">
                <h3>{r.anchor}</h3>
                <p className="!mb-0">{r.why}</p>
              </Link>
            ))}
          </div>
          <p className="mt-10">
            <Button href="/contact">Discuss your requirements</Button>
          </p>
        </div>
      </section>

      <CTASection title="Have a requirement in mind?" text="Contact Izentova to discuss it." />
    </>
  );
}
