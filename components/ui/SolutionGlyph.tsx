import { BrainCircuit, CloudCog, Compass, RadioTower, ShieldLock, Workflow } from "lucide-react";
import type { Solution } from "@/data/solutions";

const icons = {
  network: RadioTower,
  neural: BrainCircuit,
  infrastructure: CloudCog,
  security: ShieldLock,
  strategy: Compass,
  coordination: Workflow,
};

/** The one icon for each service, used wherever a small symbol is needed. */
export default function SolutionGlyph({ type, className }: { type: Solution["visual"]; className?: string }) {
  const Icon = icons[type];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
