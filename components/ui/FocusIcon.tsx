import {
  AudioLines, Bot, Brain, BrickWall, Cable, Cctv, ChartColumn, ClipboardList, Code, Droplets, Globe, Handshake, HardHat, Headset, MapPinned, PaintRoller, RadioTower, SatelliteDish, ScanEye, Server, Smartphone, Sparkles, Truck, UsersRound, Wifi, Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";

/** One symbol per focus area, keyed by "solution id/area anchor". */
const icons: Record<string, LucideIcon> = {
  "project-resource-coordination/project-management": ClipboardList,
  "project-resource-coordination/resource-planning": UsersRound,
  "project-resource-coordination/subcontractors": HardHat,
  "project-resource-coordination/vendors": Handshake,
  "project-resource-coordination/site-operations": MapPinned,
  "project-resource-coordination/mobilization": Truck,
  "project-resource-coordination/reporting": ChartColumn,
  "software-digital-development/ai-solutions": Sparkles,
  "software-digital-development/chatbots": Bot,
  "software-digital-development/voice-agents": AudioLines,
  "software-digital-development/machine-learning": Brain,
  "software-digital-development/computer-vision": ScanEye,
  "software-digital-development/websites": Globe,
  "software-digital-development/mobile": Smartphone,
  "software-digital-development/custom": Code,
  "software-digital-development/it-infrastructure": Server,
  "software-digital-development/workflow-automation": Workflow,
  "construction-technical-services/electrical": Zap,
  "construction-technical-services/plumbing": Droplets,
  "construction-technical-services/civil": BrickWall,
  "construction-technical-services/finishing": PaintRoller,
  "construction-technical-services/installation": Cable,
  "construction-technical-services/site-support": HardHat,
  "telecommunications/installation": Wrench,
  "telecommunications/microwave": SatelliteDish,
  "telecommunications/wireless": Wifi,
  "telecommunications/towers": RadioTower,
  "telecommunications/cctv": Cctv,
  "telecommunications/integration": Cable,
  "telecommunications/infrastructure-support": Headset,
};

/** `bare` draws the symbol alone, for tight lists. */
export default function FocusIcon({ area, bare }: { area: string; bare?: boolean }) {
  const Icon = icons[area];
  if (!Icon) return null;
  if (bare) return <Icon className="h-5 w-5 shrink-0 text-[var(--green)]" strokeWidth={1.6} aria-hidden="true" />;
  return (
    <span className="card-icon">
      <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
    </span>
  );
}
