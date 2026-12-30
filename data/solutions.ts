export type Area = { id: string; label: string; text: string };

export type Solution = {
  id: string;
  index: string;
  name: string;
  slug: string;
  copy: string;
  visual: "coordination" | "software" | "construction" | "network";
  heroHeadline: string;
  heroSub: string;
  /** Capabilities, in the approved order. Each id is an anchor on the service page. */
  areas: Area[];
};

const coordination =
  "We provide structured project planning, resource coordination, subcontractor management and operational support. We coordinate with qualified service providers to facilitate project execution while maintaining oversight of schedules, deliverables and performance.";

const digital =
  "Websites, mobile apps and custom software, developed around your business requirements. Practical AI for enquiries, calls, data and images, applied to a defined business task.";

const construction =
  "Electrical, plumbing and civil works, building finishing, technical installation and site technical support.";

const area = (id: string, label: string, text: string): Area => ({ id, label, text });

/** The four service divisions, in the approved order. */
export const solutions: Solution[] = [
  {
    id: "project-resource-coordination",
    index: "01",
    name: "Project Management & Operational Support",
    slug: "/solutions/project-resource-coordination",
    copy: coordination,
    visual: "coordination",
    heroHeadline: "Project Management & Operational Support",
    heroSub: coordination,
    areas: [
      area("project-management", "Project Planning", "Planning, scheduling and coordinating project activities, so that responsibilities, dependencies and milestones are clear to everyone involved."),
      area("resource-planning", "Resource Coordination", "Identifying the people, equipment and services a project needs, and coordinating when and where each is required."),
      area("subcontractors", "Subcontractor Management", "Coordinating specialized subcontractors: defining scope, aligning schedules and following up on the work assigned to them."),
      area("vendors", "Vendor Management", "Coordinating vendors and suppliers, from requirements and quotations through to delivery follow-up and issue tracking."),
      area("site-operations", "Site Operations Support", "Practical support for day-to-day site activity, including coordination of service providers, access, logistics and records."),
      area("mobilization", "Project Mobilization", "Helping a project get started: arranging the resources, providers, documentation and site readiness needed before work begins."),
      area("reporting", "Performance Monitoring & Reporting", "Tracking progress against the agreed plan and reporting status, risks and open actions to the people who need them."),
    ],
  },
  {
    id: "software-digital-development",
    index: "02",
    name: "Digital & Technology Solutions",
    slug: "/solutions/software-digital-development",
    copy: digital,
    visual: "software",
    heroHeadline: "Digital and technology solutions",
    heroSub: digital,
    areas: [
      area("ai-solutions", "AI Solutions", "Practical AI applied to a defined business task, with agreed checks on its results."),
      area("chatbots", "AI Chatbots", "Conversational assistants for customer support, business enquiries, information retrieval and workflow assistance."),
      area("voice-agents", "AI Voice & Call Agents", "AI-powered voice agents that handle conversations, answer common enquiries and support business communication."),
      area("machine-learning", "Machine Learning", "Data-driven models for prediction, classification, pattern recognition and process improvement."),
      area("computer-vision", "Computer Vision", "Image and video analysis, object detection, tracking and automated inspection where appropriate."),
      area("websites", "Website Development", "Professional business websites that are clear to use on phones and desktops."),
      area("mobile", "Mobile App Development", "Mobile applications built around the tasks your users need to complete."),
      area("custom", "Software Development", "Web applications, business software and digital platforms shaped to your process."),
      area("it-infrastructure", "IT Infrastructure", "The servers, networks and devices that your business systems run on."),
      area("workflow-automation", "Workflow Automation", "Automating repeated manual steps within your existing processes."),
    ],
  },
  {
    id: "construction-technical-services",
    index: "03",
    name: "Construction & Technical Services",
    slug: "/solutions/construction-technical-services",
    copy: construction,
    visual: "construction",
    heroHeadline: "Construction and technical services",
    heroSub: construction,
    areas: [
      area("electrical", "Electrical Works", "Electrical wiring, fittings and related site work."),
      area("plumbing", "Plumbing Works", "Water supply, drainage pipework and fixtures."),
      area("civil", "Civil Works", "Groundwork, concrete, masonry and related building work."),
      area("finishing", "Building Finishing", "Interior and exterior finishes that complete a building."),
      area("installation", "Technical Installation", "Installing and connecting technical equipment and systems."),
      area("site-support", "Site Technical Support", "Technical help on site while work is under way."),
    ],
  },
  {
    id: "telecommunications",
    index: "04",
    name: "Telecommunications & Infrastructure",
    slug: "/solutions/telecommunications",
    copy: "Network infrastructure, connectivity and implementation support for organizations that depend on their networks.",
    visual: "network",
    heroHeadline: "Telecommunications and network infrastructure",
    heroSub: "We help plan, connect, integrate and support the networks your business runs on, from a first design to day-to-day operations.",
    areas: [
      area("installation", "Telecom Installation", "Installation of telecom equipment with the associated cabling and fittings."),
      area("microwave", "Microwave Systems", "Microwave links for connectivity between sites."),
      area("wireless", "Wireless Infrastructure", "Wireless network equipment for sites and coverage areas."),
      area("towers", "Telecom Towers", "Work relating to telecom towers and the equipment mounted on them."),
      area("cctv", "CCTV Systems", "Cameras, recording and the network connections between them."),
      area("integration", "Network Integration", "Connecting telecom equipment, platforms and business systems so they share data."),
      area("infrastructure-support", "Telecom Infrastructure Support", "Support for monitoring, fault follow-up and routine network operations."),
    ],
  },
];

/** Sectors where the services can apply. Not a list of past clients. */
export const industries = [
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
  {
    name: "Telecommunications",
    challenge: "Networks that must keep running while they are being changed.",
    capability: "Network planning, integration and implementation support.",
  },
];

/** Answers restate what the site already says elsewhere; keep them factual. */
export const faqs = [
  {
    q: "What does Izentova Solutions do?",
    a: "We work in four divisions: project management and operational support, digital and technology solutions, construction and technical services, and telecommunications and infrastructure.",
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
