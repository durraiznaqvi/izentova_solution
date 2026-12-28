import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Button from "@/components/ui/Button";

export default function Positioning() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="About Izentova" title="Built to work as one">
          Every layer of transformation, so your organization can build faster, operate smarter
          and stay secure.
        </SectionHead>

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <p className="mb-7 text-[15.5px] text-[var(--muted)]">
              Izentova Solutions brings together telecommunications, artificial intelligence,
              enterprise IT, cybersecurity, strategic consulting and project and resource coordination services under one coordinated approach.
            </p>
            <div className="rounded-r-[var(--radius)] border-l-4 border-[var(--green)] bg-[var(--soft)] px-7 py-6">
              <p className="text-[15px]">
                <strong>Organizations shouldn&apos;t have to stitch together
                five vendors</strong> to get one coherent system. That belief shapes how we work.
              </p>
            </div>
            <Button href="/about" variant="ghost" className="mt-7">About the company</Button>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5">
            {[
              ["Why we exist", "Technology transformation is usually fragmented: a network vendor here, a security consultant there, an AI pilot that never reaches production. We close those gaps with one partner accountable across strategy, engineering, infrastructure and operations."],
              ["How we think", "We start from the outcome an organization needs, not the technology that is currently trending. Architecture decisions are made to be defensible five years out, not just to ship a demo."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-[var(--radius)] border border-[var(--line)] bg-white px-8 py-7 shadow-[var(--shadow)]">
                <h3 className="mb-3 text-[19px] !text-[var(--green)]">{title}</h3>
                <p className="text-[14.5px] text-[var(--muted)]">{copy}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
