import Link from "next/link";
import { Check } from "lucide-react";
import Stage from "@/components/three/Stage";
import Button from "@/components/ui/Button";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import HeroSystem from "@/components/visualizations/HeroSystem";
import { disciplines } from "@/data/disciplines";

const reasons = ["One accountable partner", "Security by design", "Business outcomes first"];

export default function Hero() {
  return (
    <section
      data-tilt
      className="relative overflow-hidden border-b border-[var(--line)] bg-[radial-gradient(70%_90%_at_75%_40%,var(--soft),transparent_70%)]"
    >
      <div className="wrap grid items-center gap-6 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
        <div className="relative z-10">
          <h1>
            <span className="eyebrow block">IT solutions company in Riyadh, Saudi Arabia</span>
            <span className="display h1-split mt-5 block">
              Engineering the <span className="text-[var(--green)]">intelligent future</span>
            </span>
          </h1>
          <p className="lead mt-6 max-w-[520px]">
            Izentova is a Riyadh technology company delivering telecommunications, artificial
            intelligence, enterprise IT, cybersecurity, consulting and project coordination as one secure, connected
            system.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/solutions">Explore solutions</Button>
            <Button href="/contact" variant="ghost">Contact us</Button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--green)]" strokeWidth={3} aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <Stage
          kind="hero"
          order={disciplines.map((d) => d.visual)}
          label="3D model of six connected service disciplines around a shared core"
          className="aspect-[1/0.92] w-full lg:-mr-4 lg:w-[calc(100%+1rem)]"
          fallback={<div className="mx-auto max-w-[520px]"><HeroSystem /></div>}
          labels={disciplines.map((d) => (
            <Link key={d.id} href={`/solutions/${d.id}`} className="chip">
              <SolutionGlyph type={d.visual} className="h-3.5 w-3.5 shrink-0" />
              {d.short}
            </Link>
          ))}
        />
      </div>
    </section>
  );
}
