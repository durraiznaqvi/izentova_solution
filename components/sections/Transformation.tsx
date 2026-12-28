import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";

const steps = [
  ["Connect", "Establish the networks and integrations that let systems communicate."],
  ["Modernize", "Replace legacy constraints with resilient, cloud-ready foundations."],
  ["Secure", "Engineer protection into architecture, identity and data."],
  ["Automate", "Remove repetitive work from critical operational paths."],
  ["Intelligence", "Turn infrastructure into systems that reason and adapt."],
];

export default function Transformation() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="How we transform" title="From infrastructure to intelligence">
          A clear path that builds each capability on a foundation that can carry it.
        </SectionHead>
        <Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([title, copy], i) => (
              <li key={title} className="rounded-[var(--radius)] border border-[var(--line)] bg-white px-6 py-7 shadow-[var(--shadow)]">
                <span className="display mb-4 block text-[28px] leading-none text-[var(--green)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-[17px]">{title}</h3>
                <p className="text-sm text-[var(--muted)]">{copy}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
