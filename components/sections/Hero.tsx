import Link from "next/link";
import Stage from "@/components/three/Stage";
import Button from "@/components/ui/Button";
import { solutions } from "@/data/solutions";

export default function Hero() {
  return (
    <section
      data-tilt
      className="relative overflow-hidden border-b border-[var(--line)] bg-[radial-gradient(70%_90%_at_75%_40%,var(--soft),transparent_70%)]"
    >
      <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="relative z-10">
          <p className="eyebrow">Project delivery and technology · Riyadh</p>
          <h1 className="display h1-split mt-5">
            Technology Solutions. <span className="text-[var(--green)]">Practical Execution.</span>
          </h1>
          <p className="lead mt-6 max-w-[540px]">
            Izentova delivers project management and operational support, digital and technology solutions,
            construction and technical services, and telecommunications infrastructure for businesses.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/solutions">Explore Our Services</Button>
            <Button href="/contact" variant="ghost">Contact Izentova</Button>
          </div>
        </div>

        {/* all four divisions, in the approved order */}
        <ul className="relative mx-auto grid w-full max-w-[560px] grid-cols-2 gap-3 sm:gap-4">
          {solutions.map((s) => (
            <li key={s.id}>
              <Link href={s.slug} className="art flex h-full flex-col rounded-[20px] p-2 sm:p-3">
                <Stage
                  kind={s.visual === "software" ? "neural" : s.visual}
                  label={`3D model representing ${s.name}`}
                  className="aspect-[1/0.86] w-full"
                />
                <span className="mt-1 px-1 pb-1 text-[12.5px] font-semibold leading-snug text-[var(--green)] sm:text-[13.5px]">
                  <span className="opacity-60">{s.index}</span> {s.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
