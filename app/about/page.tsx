import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Izentova | Technology Company in Riyadh",
  "Izentova Solutions is a Riyadh technology company simplifying complex transformation across telecom, AI, IT, cybersecurity, consulting and project coordination.",
  "/about"
);

const principles = [
  {
    title: "Why we exist",
    copy: "Technology transformation is usually fragmented: a network vendor here, a security consultant there, an AI pilot that never connects to production infrastructure. Izentova exists to close those gaps: one partner accountable across strategy, engineering, infrastructure and operations.",
  },
  {
    title: "How we think",
    copy: "We start from the outcome an organization needs, not the technology that's currently trending. Architecture decisions are made to be defensible five years out, not just to ship a demo.",
  },
  {
    title: "How we work",
    copy: "Engagements are built around the client's operating reality — existing systems, existing teams, existing constraints — rather than a fixed methodology applied regardless of context.",
  },
  {
    title: "Engineering principles",
    copy: "Systems are designed to be observable, resilient and maintainable by the teams who inherit them, not just functional at handoff.",
  },
  {
    title: "Security philosophy",
    copy: "Security is treated as an architectural property, engineered in from the first design decision, rather than a control layer bolted on before launch.",
  },
  {
    title: "Global mindset",
    copy: "Telecommunications, financial services, government and enterprise clients operate under different regulatory and infrastructure realities. Our approach is built to adapt to that variation rather than assume a single global default.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Company"
        title="Simplifying complex technology transformation"
        sub="We are a technology company in Riyadh, Saudi Arabia, built around one belief: organizations shouldn't have to stitch together five vendors to get one coherent system."
      />
      <section className="section section-soft">
        <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.07}>
              <div className="card card-hover">
                <span className="display mb-5 block text-[28px] leading-none text-[var(--green)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mb-3 text-[19px]">{p.title}</h2>
                <p className="!mb-0">{p.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap max-w-[760px]">
          <h2 className="display h2">Six service categories</h2>
          <p className="mt-5 text-[15.5px] text-[var(--muted)]">
            Telecommunications, artificial intelligence, IT solutions, cybersecurity, technology
            consulting and project and resource coordination services.
          </p>
          <p className="mt-4 text-[15.5px] text-[var(--muted)]">
            For coordination work, we provide project planning, resource coordination, subcontractor
            management and operational support through specialized third-party service providers.
          </p>
          <p className="mt-6">
            <Link href="/solutions/project-resource-coordination" className="arrow-link">
              Project and resource coordination services
            </Link>
          </p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
