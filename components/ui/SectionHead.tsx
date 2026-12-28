import Reveal from "@/components/motion/Reveal";

export default function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display h2 mt-3">{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
