export type Solution = {
  id: string;
  index: string;
  name: string;
  slug: string;
  tagline: string;
  copy: string;
  visual: "network" | "neural" | "infrastructure" | "security" | "strategy" | "coordination";
  heroHeadline: string;
  heroSub: string;
  pageCapabilities: string[];
  metaDescription: string;
};

export const solutions: Solution[] = [
  {
    id: "telecommunications",
    index: "01",
    name: "Telecommunications",
    slug: "/solutions/telecommunications",
    tagline: "Networks built for a hyper-connected world.",
    copy: "Transform telecommunications infrastructure through intelligent networks, modern architecture, automation, and connected digital ecosystems.",
    visual: "network",
    heroHeadline: "Networks built for a hyper-connected world.",
    heroSub:
      "Design, modernize and optimize the infrastructure connecting businesses, communities and digital ecosystems.",
    pageCapabilities: [
      "Network Transformation",
      "OSS/BSS Solutions",
      "5G & Connectivity",
      "Network Automation",
      "Telecom Infrastructure",
      "Cloud-Native Telecom",
      "Monitoring & Observability",
      "Systems Integration",
    ],
    metaDescription:
      "Telecommunications solutions from Izentova Solutions: network transformation, OSS/BSS, 5G, automation and infrastructure integration for operators.",
  },
  {
    id: "artificial-intelligence",
    index: "02",
    name: "Artificial Intelligence",
    slug: "/solutions/artificial-intelligence",
    tagline: "Turn intelligence into infrastructure.",
    copy: "Turn data, intelligence, and automation into practical enterprise capabilities that accelerate decisions and business transformation.",
    visual: "neural",
    heroHeadline: "Turn intelligence into infrastructure.",
    heroSub:
      "Turn enterprise data and workflows into intelligent systems that reason, automate and accelerate decision-making.",
    pageCapabilities: [
      "AI Strategy",
      "Generative AI",
      "AI Agents",
      "Workflow Automation",
      "Machine Learning",
      "Computer Vision",
      "Knowledge Systems",
      "Enterprise Copilots",
      "Data Foundations",
      "Responsible AI",
    ],
    metaDescription:
      "Enterprise AI solutions from Izentova Solutions: AI strategy, generative AI, AI agents, machine learning and responsible AI foundations.",
  },
  {
    id: "it-solutions",
    index: "03",
    name: "IT Solutions",
    slug: "/solutions/it-solutions",
    tagline: "Infrastructure ready for what comes next.",
    copy: "Build, modernize, and manage reliable technology foundations that help organizations operate, scale, and innovate.",
    visual: "infrastructure",
    heroHeadline: "Infrastructure ready for what comes next.",
    heroSub:
      "Build resilient technology foundations capable of supporting complex, rapidly evolving organizations.",
    pageCapabilities: [
      "Enterprise Infrastructure",
      "Cloud Infrastructure",
      "Managed Services",
      "Application Engineering",
      "DevOps",
      "Data Platforms",
      "Systems Integration",
      "Modern Workplace",
      "Infrastructure Modernization",
    ],
    metaDescription:
      "IT solutions from Izentova Solutions: enterprise infrastructure, cloud, managed services, application engineering and systems integration.",
  },
  {
    id: "cybersecurity",
    index: "04",
    name: "Cybersecurity",
    slug: "/solutions/cybersecurity",
    tagline: "Security engineered into every layer.",
    copy: "Strengthen digital resilience through proactive security strategies, intelligent monitoring, and comprehensive protection.",
    visual: "security",
    heroHeadline: "Security engineered into every layer.",
    heroSub:
      "Protect critical systems, data and digital operations through security engineered into every layer.",
    pageCapabilities: [
      "Security Strategy",
      "Security Architecture",
      "Network Security",
      "Cloud Security",
      "SOC & Monitoring",
      "Threat Detection",
      "Identity & Access Management",
      "Vulnerability Management",
      "Security Assessments",
    ],
    metaDescription:
      "Cybersecurity solutions from Izentova Solutions: security architecture, SOC, cloud security, identity and access, and threat detection.",
  },
  {
    id: "consulting",
    index: "05",
    name: "Technology Consulting",
    slug: "/solutions/consulting",
    tagline: "Strategy for technology that actually transforms.",
    copy: "Align business objectives with technology strategy, architecture, and transformation to create long-term enterprise value.",
    visual: "strategy",
    heroHeadline: "Strategy for technology that actually transforms.",
    heroSub: "Connect technology investment to measurable business transformation.",
    pageCapabilities: [
      "Digital Strategy",
      "Technology Roadmap",
      "Enterprise Architecture",
      "Transformation Programs",
      "AI Strategy",
      "Cloud Strategy",
      "Security Strategy",
      "Operating Model Design",
    ],
    metaDescription:
      "Technology consulting from Izentova Solutions: digital strategy, enterprise architecture, transformation roadmaps and operating model design.",
  },
  {
    id: "project-resource-coordination",
    index: "06",
    name: "Project & Resource Coordination Services",
    slug: "/solutions/project-resource-coordination",
    tagline: "Projects planned, resourced and coordinated.",
    copy: "We provide project planning, resource coordination, subcontractor management and operational support through specialized third-party service providers, ensuring efficient project execution and timely delivery.",
    visual: "coordination",
    heroHeadline: "Project & Resource Coordination",
    heroSub:
      "We provide project planning, resource coordination, subcontractor management and operational support through specialized third-party service providers, ensuring efficient project execution and timely delivery.",
    pageCapabilities: [
      "Project Management & Coordination",
      "Resource Planning & Coordination",
      "Subcontractor Management",
      "Vendor Management",
      "Site Operations Support",
      "Project Mobilization Support",
      "Performance Monitoring & Reporting",
    ],
    metaDescription:
      "Izentova provides project planning, resource coordination, subcontractor management, vendor management and operational support in Riyadh, Saudi Arabia.",
  },
];

export const industries = [
  {
    name: "Telecommunications",
    challenge: "Legacy networks under pressure from 5G, IoT and rising subscriber expectations.",
    capability: "Network modernization, OSS/BSS transformation and automation for operators.",
  },
  {
    name: "Financial Services",
    challenge: "Regulatory complexity, legacy cores and rising cyber-risk exposure.",
    capability: "Secure infrastructure, resilient architecture and compliant cloud transformation.",
  },
  {
    name: "Government & Public Sector",
    challenge: "Aging systems, citizen-service expectations and stringent security mandates.",
    capability: "Modernization, systems integration and security architecture built for public trust.",
  },
  {
    name: "Healthcare",
    challenge: "Interoperability gaps and growing demand for secure, data-driven care.",
    capability: "Data platforms, secure infrastructure and intelligent automation for care delivery.",
  },
  {
    name: "Energy & Utilities",
    challenge: "Distributed infrastructure requiring resilient, always-on connectivity and control.",
    capability: "Network infrastructure, monitoring and automation across distributed operations.",
  },
  {
    name: "Retail",
    challenge: "Omnichannel complexity and the need for real-time, data-driven operations.",
    capability: "Cloud infrastructure, data platforms and intelligent automation at scale.",
  },
  {
    name: "Enterprise",
    challenge: "Fragmented systems slowing decision-making and operational agility.",
    capability: "Systems integration, enterprise architecture and AI-driven transformation.",
  },
  {
    name: "Technology & Startups",
    challenge: "Scaling infrastructure and security without slowing product velocity.",
    capability: "Cloud-native architecture, DevOps and security built in from day one.",
  },
];

export const techCategories = [
  "AI / ML",
  "Cloud",
  "Cybersecurity",
  "Networking",
  "Telecommunications",
  "Automation",
  "Data",
  "Enterprise Applications",
  "Infrastructure",
  "APIs",
  "DevOps",
  "Observability",
];

export const differentiators = [
  {
    index: "01",
    title: "End-to-End Thinking",
    copy: "We connect strategy, engineering, infrastructure and operations instead of solving problems in isolation.",
  },
  {
    index: "02",
    title: "Security by Design",
    copy: "Security is integrated into architecture rather than added after deployment.",
  },
  {
    index: "03",
    title: "Built to Scale",
    copy: "Architectures designed for reliability, expansion and long-term change.",
  },
  {
    index: "04",
    title: "Business First",
    copy: "Technology decisions begin with outcomes, not trends.",
  },
];

export const transformationLayers = [
  "CONNECT",
  "MODERNIZE",
  "SECURE",
  "AUTOMATE",
  "INTELLIGENCE",
];

export type CaseStudy = {
  title: string;
  category: string;
  summary: string;
  art: "ai" | "telecom" | "security";
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Enterprise AI Transformation",
    category: "AI / Automation",
    summary: "Case study details available upon request.",
    art: "ai",
  },
  {
    title: "Telecom Network Modernization",
    category: "Telecommunications / Infrastructure",
    summary: "Case study details available upon request.",
    art: "telecom",
  },
  {
    title: "Security Architecture Transformation",
    category: "Cybersecurity",
    summary: "Case study details available upon request.",
    art: "security",
  },
];

/** Answers restate what the site already says elsewhere; keep them factual. */
export const faqs = [
  {
    q: "What does Izentova Solutions do?",
    a: "We engineer technology systems across six disciplines: telecommunications, artificial intelligence, IT solutions, cybersecurity, technology consulting and project and resource coordination, the last delivered through specialized third-party service providers. One partner covers strategy, engineering, infrastructure and operations.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Yes. Engagements are built around your operating reality, including existing systems, teams and constraints, rather than a fixed methodology applied regardless of context.",
  },
  {
    q: "How do you approach security?",
    a: "Security is treated as an architectural property. It is engineered in from the first design decision, not bolted on before launch.",
  },
  {
    q: "Which industries do you work with?",
    a: "Telecommunications, financial services, government and public sector, healthcare, energy and utilities, retail, enterprise, and technology companies and startups.",
  },
  {
    q: "Can we see case studies?",
    a: "Detailed case studies are shared directly with prospective clients under the appropriate confidentiality terms. Ask us when you get in touch.",
  },
  {
    q: "How quickly will we hear back?",
    a: "Typically within one business day. A specialist from the relevant discipline will follow up.",
  },
];

/** Anchored sections on each solution page; ids match the links in data/nav.ts. */
export const focusAreas: Record<string, Record<string, string>> = {
  telecommunications: {
    infrastructure: "Design and integration of the network infrastructure that services depend on.",
    "oss-bss": "Operations and business support systems for provisioning, assurance and billing.",
    modernization: "Moving legacy networks towards cloud-native, software-driven architecture.",
    "5g": "Planning and integration for 5G and next-generation connectivity.",
    automation: "Automating network operations, monitoring and repetitive workflows.",
  },
  "artificial-intelligence": {
    strategy: "Identifying where AI creates value and what data and foundations it needs.",
    "generative-ai": "Applying generative models to enterprise knowledge and content.",
    automation: "AI agents and workflows that take repetitive work out of operations.",
    ml: "Predictive models built, deployed and monitored on your data.",
    assistants: "Copilots and assistants that help teams find answers and act on them.",
    vision: "Extracting information and insight from images and video.",
  },
  "it-solutions": {
    "enterprise-it": "Infrastructure and workplace technology for complex organizations.",
    cloud: "Cloud architecture, migration and operations built for resilience.",
    "managed-services": "Ongoing management, monitoring and improvement of your IT estate.",
    integration: "Connecting applications, data and platforms so they work as one.",
    applications: "Engineering applications around the way your organization runs.",
  },
  cybersecurity: {
    assessment: "Finding gaps and vulnerabilities and prioritizing what to fix first.",
    soc: "Security operations, monitoring and threat detection.",
    "network-security": "Segmentation, protection and visibility across your networks.",
    "cloud-security": "Securing cloud workloads, configurations and data.",
    iam: "Controlling who can access what, and proving it.",
    consulting: "Security strategy and architecture advice for leadership and engineering teams.",
  },
  consulting: {
    transformation: "Shaping transformation programs around measurable business outcomes.",
    strategy: "Aligning technology investment with where the organization is heading.",
    architecture: "Enterprise architecture that stays defensible as needs change.",
    roadmaps: "Sequenced plans that move from current state to target state.",
  },
  "project-resource-coordination": {
    "project-management": "Planning, scheduling and coordinating project activities, so that responsibilities, dependencies and milestones are clear to everyone involved.",
    "resource-planning": "Identifying the people, equipment and services a project needs, and coordinating when and where each is required.",
    subcontractors: "Coordinating specialized subcontractors: defining scope, aligning schedules and following up on the work assigned to them.",
    vendors: "Coordinating vendors and suppliers, from requirements and quotations through to delivery follow-up and issue tracking.",
    "site-operations": "Practical support for day-to-day site activity, including coordination of service providers, access, logistics and records.",
    mobilization: "Helping a project get started: arranging the resources, providers, documentation and site readiness needed before work begins.",
    reporting: "Tracking progress against the agreed plan and reporting status, risks and open actions to the people who need them.",
  },
};
