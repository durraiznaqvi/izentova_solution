import PageHero from "@/components/sections/PageHero";
import Transformation from "@/components/sections/Transformation";
import ServiceCards from "@/components/sections/ServiceCards";
import CTASection from "@/components/sections/CTASection";
import SectionHead from "@/components/ui/SectionHead";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Enterprise IT Solutions in Saudi Arabia | Izentova",
  "Six disciplines from Riyadh: enterprise IT, AI, cybersecurity, telecom, technology consulting and project coordination for Saudi organizations.",
  "/solutions"
);

const link = "font-semibold text-[var(--green)] underline underline-offset-2";

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Solutions"
        label="Capabilities"
        title="Enterprise IT solutions in Saudi Arabia"
        sub="Six disciplines from one partner in Riyadh: telecommunications, artificial intelligence, IT, cybersecurity, strategy and project coordination."
      />
      <h2 className="sr-only">Our six disciplines</h2>
      <ServiceCards intro={false} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="One system" title="How the disciplines work together">
            Most programmes touch more than one. Planning them together avoids gaps between suppliers.
          </SectionHead>
          <div className="max-w-[760px] space-y-4 text-[15px] text-[var(--muted)]">
            <p>
              <Link className={link} href="/solutions/consulting">Technology consulting in Riyadh</Link> sets the
              direction and sequence. <Link className={link} href="/solutions/it-solutions">IT infrastructure and cloud services</Link> provide
              the foundation, and <Link className={link} href="/solutions/cybersecurity">cybersecurity services</Link> are
              designed into it from the start.
            </p>
            <p>
              On that base, <Link className={link} href="/solutions/artificial-intelligence">AI and automation solutions</Link> put
              company data to work, while <Link className={link} href="/solutions/telecommunications">telecom and network solutions</Link> connect
              people, sites and services. <Link className={link} href="/solutions/project-resource-coordination">Project and resource coordination</Link> adds
              planning, vendor and site support through specialized third-party providers. <Link className={link} href="/industries">See the industries we serve</Link> or{" "}
              <Link className={link} href="/contact">discuss your project</Link>.
            </p>
          </div>
        </div>
      </section>
      <Transformation />
      <CTASection />
    </>
  );
}
