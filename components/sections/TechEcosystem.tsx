import {
  Activity, BrainCircuit, Cloud, Database, GitBranch, LayoutGrid,
  Network, Plug, RadioTower, Server, ShieldCheck, Workflow,
} from "lucide-react";
import { techCategories } from "@/data/solutions";

const icons: Record<string, React.ElementType> = {
  "AI / ML": BrainCircuit,
  Cloud,
  Cybersecurity: ShieldCheck,
  Networking: Network,
  Telecommunications: RadioTower,
  Automation: Workflow,
  Data: Database,
  "Enterprise Applications": LayoutGrid,
  Infrastructure: Server,
  APIs: Plug,
  DevOps: GitBranch,
  Observability: Activity,
};

export default function TechEcosystem() {
  return (
    <section aria-labelledby="stack-label" className="border-b border-[var(--line)] py-12">
      <div className="wrap">
        <h2
          id="stack-label"
          className="!font-sans !text-[var(--muted)] mb-6 text-center text-xs !font-semibold uppercase !tracking-[0.12em]"
        >
          Built across the modern technology stack
        </h2>
      </div>
      <div className="marquee">
        <div className="marquee-inner">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex flex-wrap justify-center gap-4 pr-4">
              {techCategories.map((cat) => {
                const Icon = icons[cat] ?? Server;
                return (
                  <li key={cat} className="flex items-center gap-3 whitespace-nowrap rounded-full border border-[var(--line)] bg-white px-5 py-3 text-sm font-semibold">
                    <Icon className="h-[18px] w-[18px] text-[var(--green)]" strokeWidth={1.6} aria-hidden="true" />
                    {cat}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
