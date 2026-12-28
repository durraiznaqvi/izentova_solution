import Breadcrumb, { type Crumb } from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";

export default function PageHero({
  crumb,
  crumbs,
  label,
  title,
  sub,
  action,
  visual,
}: {
  crumb?: string;
  crumbs?: Crumb[];
  label: string;
  title: string;
  sub: string;
  action?: string;
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] pb-16 pt-10 lg:pb-20">
      <div className="wrap">
        <Breadcrumb items={crumbs ?? [{ label: "Home", href: "/" }, { label: crumb ?? label }]} />
        <div className={visual ? "grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]" : ""}>
          <div>
            <p className="eyebrow">{label}</p>
            <h1 className="display h1 mt-4 max-w-[760px]">{title}</h1>
            <p className="lead mt-5 max-w-[620px]">{sub}</p>
            {action && <Button href="/contact" className="mt-8">{action}</Button>}
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}
