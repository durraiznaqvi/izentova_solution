import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Izentova | Project Delivery & Technology in Riyadh",
  "Izentova Solutions is a Riyadh company working in project management, digital technology, construction and technical services, and telecom infrastructure.",
  "/about"
);

const principles = [
  {
    title: "What we focus on",
    copy: "Four divisions, led by project management and operational support. We would rather do these clearly than list everything in technology.",
  },
  {
    title: "How we work",
    copy: "Work is planned around the client's operating reality: existing systems, teams and constraints.",
  },
  {
    title: "Clear responsibilities",
    copy: "Where third-party providers carry out work, we say so, and each party's part is agreed before it starts.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Company"
        title="A focused technology and project delivery company"
        sub="We operate from Riyadh, Saudi Arabia, in project management and operational support, digital and technology solutions, construction and technical services, and telecommunications infrastructure."
      />
      <section className="section section-soft">
        <div className="wrap grid gap-6 md:grid-cols-3">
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
          <h2 className="display h2">Our four divisions</h2>
          <ol className="mt-6 border-t border-[var(--line)]">
            {solutions.map((s) => (
              <li key={s.id} className="border-b border-[var(--line)] py-5">
                <Link href={s.slug} className="arrow-link !text-[17px]">{s.index} · {s.name}</Link>
                <p className="mt-2 text-[15px] text-[var(--muted)]">{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTASection />
    </>
  );
}
