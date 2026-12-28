export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavCategory = {
  label: string;
  href: string;
  description: string;
  links: NavLink[];
};

export const solutionsMenu: NavCategory[] = [
  {
    label: "Telecommunications",
    href: "/solutions/telecommunications",
    description: "Networks and connectivity for a hyper-connected world.",
    links: [
      { label: "Telecom Infrastructure", href: "/solutions/telecommunications#infrastructure" },
      { label: "OSS/BSS Solutions", href: "/solutions/telecommunications#oss-bss" },
      { label: "Network Modernization", href: "/solutions/telecommunications#modernization" },
      { label: "5G & Connectivity", href: "/solutions/telecommunications#5g" },
      { label: "Telecom Automation", href: "/solutions/telecommunications#automation" },
    ],
  },
  {
    label: "Artificial Intelligence",
    href: "/solutions/artificial-intelligence",
    description: "Enterprise data and workflows, turned into intelligent systems.",
    links: [
      { label: "AI Strategy", href: "/solutions/artificial-intelligence#strategy" },
      { label: "Generative AI", href: "/solutions/artificial-intelligence#generative-ai" },
      { label: "AI Automation", href: "/solutions/artificial-intelligence#automation" },
      { label: "Machine Learning", href: "/solutions/artificial-intelligence#ml" },
      { label: "Intelligent Assistants", href: "/solutions/artificial-intelligence#assistants" },
      { label: "Computer Vision", href: "/solutions/artificial-intelligence#vision" },
    ],
  },
  {
    label: "IT Solutions",
    href: "/solutions/it-solutions",
    description: "Resilient technology foundations for complex organizations.",
    links: [
      { label: "Enterprise IT", href: "/solutions/it-solutions#enterprise-it" },
      { label: "Cloud Infrastructure", href: "/solutions/it-solutions#cloud" },
      { label: "Managed Services", href: "/solutions/it-solutions#managed-services" },
      { label: "Systems Integration", href: "/solutions/it-solutions#integration" },
      { label: "Application Development", href: "/solutions/it-solutions#applications" },
    ],
  },
  {
    label: "Cybersecurity",
    href: "/solutions/cybersecurity",
    description: "Security engineered into every layer of the enterprise.",
    links: [
      { label: "Security Assessment", href: "/solutions/cybersecurity#assessment" },
      { label: "SOC & Monitoring", href: "/solutions/cybersecurity#soc" },
      { label: "Network Security", href: "/solutions/cybersecurity#network-security" },
      { label: "Cloud Security", href: "/solutions/cybersecurity#cloud-security" },
      { label: "Identity & Access", href: "/solutions/cybersecurity#iam" },
      { label: "Security Consulting", href: "/solutions/cybersecurity#consulting" },
    ],
  },
  {
    label: "Consulting",
    href: "/solutions/consulting",
    description: "Connecting technology investment to measurable transformation.",
    links: [
      { label: "Digital Transformation", href: "/solutions/consulting#transformation" },
      { label: "Technology Strategy", href: "/solutions/consulting#strategy" },
      { label: "Architecture Advisory", href: "/solutions/consulting#architecture" },
      { label: "Transformation Roadmaps", href: "/solutions/consulting#roadmaps" },
    ],
  },
  {
    label: "Project & Resource Coordination",
    href: "/solutions/project-resource-coordination",
    description: "Project planning and site support through specialized third-party providers.",
    links: [
      { label: "Project Management & Coordination", href: "/solutions/project-resource-coordination#project-management" },
      { label: "Resource Planning & Coordination", href: "/solutions/project-resource-coordination#resource-planning" },
      { label: "Subcontractor Management", href: "/solutions/project-resource-coordination#subcontractors" },
      { label: "Vendor Management", href: "/solutions/project-resource-coordination#vendors" },
      { label: "Site Operations Support", href: "/solutions/project-resource-coordination#site-operations" },
      { label: "Project Mobilization Support", href: "/solutions/project-resource-coordination#mobilization" },
      { label: "Performance Monitoring & Reporting", href: "/solutions/project-resource-coordination#reporting" },
    ],
  },
];

export const primaryNav: NavLink[] = [
  { label: "Industries", href: "/industries" },
  { label: "Company", href: "/about" },
  { label: "Work", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];
