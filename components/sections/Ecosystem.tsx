"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Stage from "@/components/three/Stage";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import { disciplines } from "@/data/disciplines";

export default function Ecosystem() {
  const [active, setActive] = useState(0);
  const router = useRouter();

  return (
    <section id="ecosystem" className="section">
      <div className="wrap">
        <div className="mx-auto mb-12 max-w-[780px] text-center">
          <p className="eyebrow">Technology ecosystem</p>
          <h2 className="display h2 mt-3">One Technology Partner. Every Layer of Transformation.</h2>
          <p className="lead mx-auto mt-4 max-w-[560px]">
            Choose a discipline to see its role and how it connects to the others.
          </p>
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <ol className="order-2 lg:order-1">
            {disciplines.map((d, i) => (
              <li key={d.id} className="eco-step">
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="eco-icon">
                    <SolutionGlyph type={d.visual} className="h-5 w-5" />
                  </span>
                  <span className="font-[family-name:var(--f-head)] text-[16px] font-bold">{d.name}</span>
                </button>
                {active === i && (
                  <div className="pb-3 pl-[68px] pr-3">
                    <p className="text-[14.5px] text-[var(--muted)]">{d.role}</p>
                    <Link href={`/solutions/${d.id}`} className="arrow-link mt-2">
                      Explore {d.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <Stage
            kind="diagram"
            fallback={<SolutionGlyph type={disciplines[active].visual} className="stage-glyph" />}
            order={disciplines.map((d) => d.visual)}
            active={active}
            onHover={setActive}
            onSelect={(i) => router.push(`/solutions/${disciplines[i].id}`)}
            label={`3D network diagram of the five disciplines, showing ${disciplines[active].name}`}
            className="order-1 aspect-[1/0.8] w-full rounded-[24px] border border-[var(--line)] bg-[radial-gradient(90%_90%_at_50%_30%,#fff,var(--mint))] lg:order-2"
          />
        </div>
      </div>
    </section>
  );
}
