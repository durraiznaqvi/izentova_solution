import {
  AppWindow, Blocks, ChartColumn, ClipboardList, Handshake, HardHat, MapPinned, Truck, UsersRound, Bot, Brain, Cable, ClipboardCheck, Cloud, CloudCheck, FingerprintPattern, Headset,
  Lightbulb, MessagesSquare, MonitorCog, Network, Radar, Radio, RadioTower, RefreshCw, Route,
  ScanEye, Server, Shield, ShieldCheck, Sparkles, Target, Workflow, type LucideIcon,
} from "lucide-react";

/** One symbol per focus area, keyed by "solution id/area anchor". */
const icons: Record<string, LucideIcon> = {
  "telecommunications/infrastructure": RadioTower,
  "telecommunications/oss-bss": MonitorCog,
  "telecommunications/modernization": Network,
  "telecommunications/5g": Radio,
  "telecommunications/automation": Workflow,
  "artificial-intelligence/strategy": Lightbulb,
  "artificial-intelligence/generative-ai": Sparkles,
  "artificial-intelligence/automation": Bot,
  "artificial-intelligence/ml": Brain,
  "artificial-intelligence/assistants": MessagesSquare,
  "artificial-intelligence/vision": ScanEye,
  "it-solutions/enterprise-it": Server,
  "it-solutions/cloud": Cloud,
  "it-solutions/managed-services": Headset,
  "it-solutions/integration": Cable,
  "it-solutions/applications": AppWindow,
  "cybersecurity/assessment": ClipboardCheck,
  "cybersecurity/soc": Radar,
  "cybersecurity/network-security": Shield,
  "cybersecurity/cloud-security": CloudCheck,
  "cybersecurity/iam": FingerprintPattern,
  "cybersecurity/consulting": ShieldCheck,
  "consulting/transformation": RefreshCw,
  "consulting/strategy": Target,
  "consulting/architecture": Blocks,
  "consulting/roadmaps": Route,
  "project-resource-coordination/project-management": ClipboardList,
  "project-resource-coordination/resource-planning": UsersRound,
  "project-resource-coordination/subcontractors": HardHat,
  "project-resource-coordination/vendors": Handshake,
  "project-resource-coordination/site-operations": MapPinned,
  "project-resource-coordination/mobilization": Truck,
  "project-resource-coordination/reporting": ChartColumn,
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
