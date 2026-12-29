/**
 * Long-form copy for each service page. It describes services management has listed
 * and makes no claims about clients, results, certifications or team size.
 */
export type ServiceContent = {
  title: string;
  description: string;
  heading: string;
  intro: string[];
  applicationsHeading: string;
  applications: { sector: string; use: string }[];
  questionsHeading: string;
  faqs: { q: string; a: string }[];
  /** Ordered delivery stages. */
  approach: string[];
  related: { slug: string; anchor: string; why: string }[];
};

export const serviceContent: Record<string, ServiceContent> = {
  telecommunications: {
    title: "Telecom Solutions in Saudi Arabia | Izentova",
    description:
      "Telecom solutions from Riyadh: network infrastructure, connectivity, systems integration and implementation support for organizations in Saudi Arabia.",
    heading: "Telecom infrastructure and network solutions in Saudi Arabia",
    intro: [
      "Izentova works with organizations whose services depend on the network. The work covers the infrastructure itself, the connections between sites and systems, and the coordination needed to change them.",
      "Few networks start from a blank sheet. We plan around the equipment, vendors and processes already in service, so changes can be introduced in stages while the current network keeps running.",
    ],
    approach: ["Requirements", "Network Planning", "Integration", "Implementation Support", "Operations Support"],
    applicationsHeading: "Where telecom solutions apply",
    applications: [
      { sector: "Multi-site organizations", use: "Connecting offices and locations, with visibility of how the links are performing." },
      { sector: "Network upgrades", use: "Planning the order of changes and coordinating suppliers so that services stay available." },
      { sector: "Telecom project rollouts", use: "Implementation support covering schedules, site readiness, records and handover." },
    ],
    questionsHeading: "Questions about telecom projects",
    faqs: [
      { q: "Can a network be changed without replacing everything at once?", a: "Usually, yes. The work is sequenced by dependency and risk, with old and new running side by side until each service has moved and been checked." },
      { q: "What should we prepare before a first conversation?", a: "A short description of the network and the systems around it, what is causing the most difficulty, and any deadlines you are working to." },
    ],
    related: [
      { slug: "project-resource-coordination", anchor: "Project and resource coordination", why: "Planning, mobilization and site support for rollout work, through third-party providers." },
      { slug: "software-digital-development", anchor: "Custom software development", why: "Internal tools that connect network information to business processes." },
    ],
  },
  "project-resource-coordination": {
    title: "Project Coordination Services in Saudi Arabia | Izentova",
    description:
      "Project management support from Riyadh: resource coordination, subcontractor and vendor management and site support through specialized third-party providers.",
    heading: "Project and resource coordination in Riyadh and across Saudi Arabia",
    intro: [
      "Izentova supports organizations with structured project coordination, resource planning, subcontractor and vendor management, and site operational support through specialized third-party service providers.",
      "Izentova's part is coordination: planning the work, arranging suitable providers, keeping them aligned and reporting progress. Specialist site and operational activities are carried out by the third-party providers engaged for them.",
    ],
    approach: ["Project Planning", "Resource Coordination", "Vendor & Subcontractor Alignment", "Operational Monitoring", "Performance Reporting"],
    applicationsHeading: "Where coordination support helps",
    applications: [
      { sector: "Project start-up", use: "Arranging providers, documentation and site readiness before work begins." },
      { sector: "Several providers on one job", use: "One schedule and one list of open actions across subcontractors and vendors." },
      { sector: "Ongoing site activity", use: "Following up access, logistics, records and status reporting." },
    ],
    questionsHeading: "Questions about coordination work",
    faqs: [
      { q: "Who performs the work on site?", a: "Specialized third-party service providers. Izentova coordinates and supports them; the scope and responsibilities of each party are agreed for the project." },
      { q: "Can you coordinate providers we have already appointed?", a: "This can be discussed. The starting point is each provider's scope and how information should flow between them." },
    ],
    related: [
      { slug: "telecommunications", anchor: "Telecommunications solutions", why: "Network planning and integration for connectivity projects." },
      { slug: "software-digital-development", anchor: "Business software development", why: "Simple tools for tracking schedules, actions and records." },
    ],
  },
  "software-digital-development": {
    title: "Software & Website Development in Riyadh | Izentova",
    description:
      "Website, mobile app and custom software development from Riyadh: business websites, web applications and digital platforms for organizations in Saudi Arabia.",
    heading: "Website, mobile app and custom software development in Riyadh",
    intro: [
      "Izentova develops digital products according to business requirements: professional websites, custom web applications, mobile applications and business software.",
      "We start with who will use it and what they need to do. That decides the screens, the content and the features, and keeps the first release focused.",
    ],
    approach: ["Requirements", "User Experience Design", "Development", "Testing", "Launch & Handover"],
    applicationsHeading: "What we build for",
    applications: [
      { sector: "Presenting a business", use: "Websites that explain services clearly and give visitors an obvious next step." },
      { sector: "Running a process", use: "Web applications that replace spreadsheets and messages with one shared record." },
      { sector: "Reaching users on phones", use: "Mobile applications for tasks people complete on the move." },
    ],
    questionsHeading: "Questions about development projects",
    faqs: [
      { q: "Do we need a full specification before we start?", a: "No. A description of the users, the problem and the must-have features is enough to begin scoping." },
      { q: "Who maintains the product after launch?", a: "Handover, access and any ongoing maintenance are agreed for each project." },
    ],
    related: [
      { slug: "artificial-intelligence", anchor: "AI and automation", why: "Adding a chatbot or model where it serves a real task." },
      { slug: "telecommunications", anchor: "Telecom systems integration", why: "Connecting software with network platforms." },
    ],
  },
  "artificial-intelligence": {
    title: "AI Chatbots & Voice Agents in Saudi Arabia | Izentova",
    description:
      "Practical AI from Riyadh: AI chatbot development, voice and call agents, machine learning and computer vision for businesses in Saudi Arabia.",
    heading: "Practical AI solutions in Saudi Arabia",
    intro: [
      "Izentova applies AI to specific business tasks: answering enquiries, handling routine calls, finding patterns in data and reading images or video.",
      "A useful AI project starts with the task and the data behind it. We agree how results will be checked, and where a person takes over, before anything is relied on. Where both Arabic and English matter, the system needs to be tested in both.",
    ],
    approach: ["Define the Task", "Review the Data", "Build a Pilot", "Test Against Agreed Measures", "Deploy & Monitor"],
    applicationsHeading: "Where AI can help",
    applications: [
      { sector: "Customer enquiries", use: "A chatbot or voice agent answers common questions and passes the rest to staff." },
      { sector: "Planning and sorting", use: "Models that forecast, classify or flag unusual cases from your data." },
      { sector: "Visual checks", use: "Detecting or tracking objects in images and video, where the conditions allow it." },
    ],
    questionsHeading: "Questions about AI projects",
    faqs: [
      { q: "How accurate will it be?", a: "That depends on the task and the data, so we do not quote a figure in advance. A pilot measures it on your own examples." },
      { q: "Can a person take over from a chatbot or voice agent?", a: "Hand-over to people is part of the design: when it happens and what information is passed on." },
    ],
    related: [
      { slug: "software-digital-development", anchor: "Custom software development", why: "The application an AI feature sits inside." },
      { slug: "telecommunications", anchor: "Connectivity solutions", why: "Reliable links for voice and data services." },
    ],
  },
};
