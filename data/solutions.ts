export type Solution = {
  id: string;
  index: string;
  name: string;
  slug: string;
  copy: string;
  visual: "network" | "coordination" | "software" | "neural";
  heroHeadline: string;
  heroSub: string;
  /** Short highlights shown on the homepage and services overview. */
  highlights: string[];
};

const coordination =
  "We provide project planning, resource coordination, subcontractor management and operational support through specialized third-party service providers, ensuring efficient project execution and timely delivery.";

/** The four service pillars, in order of priority. */
export const solutions: Solution[] = [
  {
    id: "telecommunications",
    index: "01",
    name: "Telecommunications",
    slug: "/solutions/telecommunications",
    copy: "Network infrastructure, connectivity and implementation support for organizations that depend on their networks.",
    visual: "network",
    heroHeadline: "Telecommunications solutions and network infrastructure",
    heroSub:
      "We help plan, connect, integrate and support the networks your business runs on, from a first design to day-to-day operations.",
    highlights: [
      "Network infrastructure",
      "Network transformation",
      "Planning & coordination",
      "Telecom systems integration",
      "Operations & implementation support",
    ],
  },
  {
    id: "project-resource-coordination",
    index: "02",
    name: "Project & Resource Coordination",
    slug: "/solutions/project-resource-coordination",
    copy: coordination,
    visual: "coordination",
    heroHeadline: "Project & Resource Coordination",
    heroSub: coordination,
    highlights: [
      "Project management & coordination",
      "Resource planning",
      "Subcontractor & vendor management",
      "Site operations support",
      "Monitoring & reporting",
    ],
  },
  {
    id: "software-digital-development",
    index: "03",
    name: "Software & Digital Development",
    slug: "/solutions/software-digital-development",
    copy: "Websites, mobile apps and custom software, developed around your business requirements.",
    visual: "software",
    heroHeadline: "Software and digital development",
    heroSub:
      "We develop business websites, web applications, mobile apps and custom software according to what your organization needs them to do.",
    highlights: ["Website development", "Mobile app development", "Custom software development"],
  },
  {
    id: "artificial-intelligence",
    index: "04",
    name: "AI & Intelligent Automation",
    slug: "/solutions/artificial-intelligence",
    copy: "Practical AI for enquiries, calls, data and images, applied to a defined business task.",
    visual: "neural",
    heroHeadline: "AI and intelligent automation",
    heroSub:
      "Chatbots, voice agents, machine learning and computer vision, designed around a specific task and checked against it.",
    highlights: ["AI chatbots", "AI voice & call agents", "Machine learning", "Computer vision"],
  },
];

/** Sectors where the services can apply. Not a list of past clients. */
export const industries = [
  {
    name: "Telecommunications",
    challenge: "Networks that must keep running while they are being changed.",
    capability: "Network planning, integration and implementation support.",
  },
  {
    name: "Construction & Infrastructure Projects",
    challenge: "Many providers, schedules and site requirements to keep aligned.",
    capability: "Project, subcontractor and vendor coordination with regular reporting.",
  },
  {
    name: "Education & Sports",
    challenge: "Explaining services clearly and serving people on their phones.",
    capability: "Websites, mobile apps and movement analysis with computer vision.",
  },
  {
    name: "Businesses handling enquiries",
    challenge: "Repeated questions and calls that take staff away from other work.",
    capability: "Chatbots and voice agents with a clear hand-over to people.",
  },
];

/** Answers restate what the site already says elsewhere; keep them factual. */
export const faqs = [
  {
    q: "What does Izentova Solutions do?",
    a: "We focus on four areas: telecommunications, project and resource coordination, software and digital development, and AI and intelligent automation.",
  },
  {
    q: "Do you carry out all project and site work with your own staff?",
    a: "No. Coordination and operational support are provided through specialized third-party service providers. Who is responsible for what is agreed for each project.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Yes. Work is planned around the systems, teams and constraints you already have.",
  },
  {
    q: "Can we see examples of your work?",
    a: "Our website and app projects are shown on the Work page.",
  },
];

/** Anchored sections on each service page; ids match the links in data/nav.ts. */
export const focusAreas: Record<string, Record<string, string>> = {
  telecommunications: {
    infrastructure: "Design and set-up of the network infrastructure your services depend on.",
    transformation: "Moving from ageing networks to current architecture in planned stages.",
    planning: "Network planning, sequencing and coordination between the parties involved.",
    connectivity: "Connectivity between offices, sites, data centres and cloud services.",
    integration: "Connecting telecom equipment, platforms and business systems so they share data.",
    operations: "Support for monitoring, fault follow-up and routine network operations.",
    implementation: "Practical support for telecom projects during rollout and handover.",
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
  "software-digital-development": {
    websites: "Professional business websites that are clear to use on phones and desktops.",
    mobile: "Mobile applications built around the tasks your users need to complete.",
    custom: "Web applications, business software and digital platforms shaped to your process.",
  },
  "artificial-intelligence": {
    chatbots: "Conversational assistants for customer support, business enquiries, information retrieval and workflow assistance.",
    "voice-agents": "AI-powered voice agents that handle conversations, answer common enquiries and support business communication.",
    "machine-learning": "Data-driven models for prediction, classification, pattern recognition and process improvement.",
    "computer-vision": "Image and video analysis, object detection, tracking and automated inspection where appropriate.",
  },
};
