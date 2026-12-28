import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Careers",
  "Careers at Izentova Solutions in Riyadh: work on telecommunications, AI, IT infrastructure and cybersecurity systems.",
  "/careers"
);

const values = [
  {
    title: "Depth over breadth",
    copy: "We'd rather have people who go deep on their discipline than generalists who skim every layer of the stack.",
  },
  {
    title: "Ownership",
    copy: "Engagements are handed to people who see them through, not passed between disconnected teams.",
  },
  {
    title: "Direct communication",
    copy: "Technical disagreement is expected and welcomed — decisions are made on the merits of the argument.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        label="Careers"
        title="Build the systems that run the next decade"
        sub="We don't have open roles listed at the moment. If you work in telecommunications, AI, IT infrastructure or cybersecurity and think you'd be a strong fit, we'd still like to hear from you."
        action="Get in touch"
      />
      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Culture" title="How we work" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="card card-hover">
                  <h3>{v.title}</h3>
                  <p className="!mb-0">{v.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
