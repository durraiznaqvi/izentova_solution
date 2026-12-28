import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import FaqList from "@/components/ui/FaqList";
import { faqs } from "@/data/solutions";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Common questions">
          Get in touch for anything not covered here.
        </SectionHead>
        <Reveal className="max-w-[820px]">
          <FaqList items={faqs} name="faq" />
        </Reveal>
      </div>
    </section>
  );
}
