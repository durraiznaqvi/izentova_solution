import Link from "next/link";
import Stage from "@/components/three/Stage";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { solutions } from "@/data/solutions";

function Division({ solution: s }: { solution: (typeof solutions)[number] }) {
  return (
    <li>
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
  );
}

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

        {/* all four divisions, in the approved order, joined to the one company */}
        <div className="mx-auto w-full max-w-[560px]">
          <ul className="grid grid-cols-2 gap-x-3 sm:gap-x-4">
            {solutions.slice(0, 2).map((s) => (
              <Division key={s.id} solution={s} />
            ))}
          </ul>
          <div className="relative flex h-24 items-center justify-center sm:h-28">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
              {["M25 0V50H50", "M75 0V50H50", "M25 100V50H50", "M75 100V50H50"].map((d) => (
                <path key={d} d={d} fill="none" stroke="var(--green)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="dash" />
              ))}
            </svg>
            <div className="relative rounded-full border-2 border-[var(--green)] bg-white px-4 py-3 shadow-[var(--shadow)] sm:px-6 sm:py-4">
              <Logo className="!h-7 !w-auto sm:!h-9" />
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 sm:gap-x-4">
            {solutions.slice(2).map((s) => (
              <Division key={s.id} solution={s} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
