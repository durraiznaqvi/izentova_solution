import { focusAreas, solutions } from "@/data/solutions";

export type NavLink = {
  label: string;
  href: string;
};

export type NavCategory = {
  label: string;
  href: string;
  description: string;
  links: NavLink[];
};

const labels: Record<string, Record<string, string>> = {
  telecommunications: {
    infrastructure: "Network Infrastructure",
    transformation: "Network Transformation",
    planning: "Network Planning & Coordination",
    connectivity: "Connectivity Solutions",
    integration: "Telecom Systems Integration",
    operations: "Network Operations Support",
    implementation: "Project Implementation Support",
  },
  "project-resource-coordination": {
    "project-management": "Project Management & Coordination",
    "resource-planning": "Resource Planning & Coordination",
    subcontractors: "Subcontractor Management",
    vendors: "Vendor Management",
    "site-operations": "Site Operations Support",
    mobilization: "Project Mobilization Support",
    reporting: "Performance Monitoring & Reporting",
  },
  "software-digital-development": {
    websites: "Website Development",
    mobile: "Mobile App Development",
    custom: "Custom Software Development",
  },
  "artificial-intelligence": {
    chatbots: "AI Chatbots",
    "voice-agents": "AI Voice & Call Agents",
    "machine-learning": "Machine Learning Solutions",
    "computer-vision": "Computer Vision Solutions",
  },
};

const descriptions: Record<string, string> = {
  telecommunications: "Network infrastructure, connectivity and implementation support.",
  "project-resource-coordination": "Project planning and site support through specialized third-party providers.",
  "software-digital-development": "Websites, mobile apps and custom software.",
  "artificial-intelligence": "Chatbots, voice agents, machine learning and computer vision.",
};

export const solutionsMenu: NavCategory[] = solutions.map((s) => ({
  label: s.name,
  href: s.slug,
  description: descriptions[s.id],
  links: Object.keys(focusAreas[s.id]).map((id) => ({ label: labels[s.id][id], href: `${s.slug}#${id}` })),
}));

export const primaryNav: NavLink[] = [
  { label: "Company", href: "/about" },
  { label: "Work", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];
