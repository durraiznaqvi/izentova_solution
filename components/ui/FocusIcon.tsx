import {
  AudioLines, Bot, Brain, Cable, ChartColumn, ClipboardList, Code, Globe, Handshake, HardHat, Headset, MapPinned,
  RadioTower, RefreshCw, Route, ScanEye, Share2, Smartphone, Truck, UsersRound, Wrench, type LucideIcon,
} from "lucide-react";

/** One symbol per focus area, keyed by "solution id/area anchor". */
const icons: Record<string, LucideIcon> = {
  "telecommunications/infrastructure": RadioTower,
  "telecommunications/transformation": RefreshCw,
  "telecommunications/planning": Route,
  "telecommunications/connectivity": Share2,
  "telecommunications/integration": Cable,
  "telecommunications/operations": Headset,
  "telecommunications/implementation": Wrench,
  "project-resource-coordination/project-management": ClipboardList,
  "project-resource-coordination/resource-planning": UsersRound,
  "project-resource-coordination/subcontractors": HardHat,
  "project-resource-coordination/vendors": Handshake,
  "project-resource-coordination/site-operations": MapPinned,
  "project-resource-coordination/mobilization": Truck,
  "project-resource-coordination/reporting": ChartColumn,
  "software-digital-development/websites": Globe,
  "software-digital-development/mobile": Smartphone,
  "software-digital-development/custom": Code,
  "artificial-intelligence/chatbots": Bot,
  "artificial-intelligence/voice-agents": AudioLines,
  "artificial-intelligence/machine-learning": Brain,
  "artificial-intelligence/computer-vision": ScanEye,
};

export default function FocusIcon({ area }: { area: string }) {
  const Icon = icons[area];
  if (!Icon) return null;
  return (
    <span className="card-icon">
      <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
    </span>
  );
}
