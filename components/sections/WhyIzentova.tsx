import { Layers, Scaling, ShieldCheck, Target } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { differentiators } from "@/data/solutions";

const icons = [Layers, ShieldCheck, Scaling, Target];

export default function WhyIzentova() {
  return (
    <section className="section section-soft">
      <div className="wrap">
        <SectionHead eyebrow="Why Izentova" title="Complex technology made strategically simple">
          Four principles guide every architecture decision we make.
        </SectionHead>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={d.index} delay={i * 0.07}>
                <div className="card card-hover">
                  <span className="card-icon">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3>{d.title}</h3>
                  <p className="!mb-0">{d.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
