import { solutions } from "@/data/solutions";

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

const descriptions: Record<string, string> = {
  "project-resource-coordination": "Project planning and site support through specialized third-party providers.",
  "software-digital-development": "AI, websites, mobile apps, software and automation.",
  "construction-technical-services": "Electrical, plumbing and civil works, finishing and installation.",
  telecommunications: "Telecom installation, wireless, towers, CCTV and network integration.",
};

export const solutionsMenu: NavCategory[] = solutions.map((s) => ({
  label: s.name,
  href: s.slug,
  description: descriptions[s.id],
  links: s.areas.map((a) => ({ label: a.label, href: `${s.slug}#${a.id}` })),
}));

export const primaryNav: NavLink[] = [
  { label: "Company", href: "/about" },
  { label: "Work", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];
