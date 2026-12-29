import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

export default function CTASection({
  title = "Tell us what needs to get done",
  text = "A project to coordinate, software to build, site work to arrange or a network to plan: send us the details and we will talk it through.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="wrap py-16">
      <div className="deep relative overflow-hidden rounded-[24px] px-6 py-14 sm:px-14 sm:py-16">
      <svg aria-hidden="true" viewBox="0 0 600 500" className="pointer-events-none absolute -right-32 -top-10 w-[520px] opacity-[0.14]">
        <g stroke="#9fd8b2" strokeWidth="1.2" fill="none">
          <path d="M40 400L120 320V220L220 120H380L460 200V380H340L260 460H140L40 400M120 320H260L340 380M260 320V460M460 200L560 120" />
        </g>
        <g fill="#9fd8b2">
          {[[40, 400], [120, 320], [220, 120], [260, 460], [340, 380], [460, 200], [560, 120]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
          ))}
        </g>
      </svg>
      <div className="relative">
        <Reveal>
          <p className="eyebrow !text-[var(--accent-on-deep)]">Start an enquiry</p>
          <h2 className="display h2 mt-4 max-w-[720px]">{title}</h2>
          <p className="mt-5 max-w-[620px] text-[#c9ddd0]">
            {text}
          </p>
          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Button href="/contact" variant="light">Start a conversation</Button>
            <a href={`mailto:${site.email}`} className="btn-email">{site.email}</a>
          </div>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
