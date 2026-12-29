import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";

const steps = [
  ["Understand", "Agree the requirement, the constraints and what a good result looks like."],
  ["Plan", "Set out the scope, the order of work and who is responsible for each part."],
  ["Deliver", "Build or coordinate the work, checking progress against the plan."],
  ["Support", "Hand over, report and follow up on open items."],
];

export default function HowWeWork() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="How we work" title="Plan first, then execute">
          The same four steps apply to a coordination assignment, a software build, site work or a network change.
        </SectionHead>
        <Reveal>
          <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, copy], i) => (
              <li key={title} className="border-t border-[var(--line)] pt-5">
                <span className="display mb-3 block text-[26px] leading-none text-[var(--green)]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mb-2 text-[18px]">{title}</h3>
                <p className="text-sm text-[var(--muted)]">{copy}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
