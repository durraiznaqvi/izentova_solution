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
  "project-resource-coordination": {
    title: "Project Management & Operational Support | Izentova",
    description: "Project planning, resource coordination, subcontractor and vendor management and site operations support from Riyadh, through specialized third-party providers.",
    heading: "Project management and operational support in Saudi Arabia",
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
      { slug: "software-digital-development", anchor: "Digital and technology solutions", why: "Software and automation for tracking schedules, actions and records." },
      { slug: "construction-technical-services", anchor: "Construction and technical services", why: "Electrical, plumbing, civil and finishing works." },
    ],
  },
  "software-digital-development": {
    title: "AI, Software & Website Development in Riyadh | Izentova",
    description: "AI chatbots and voice agents, machine learning, computer vision, website, mobile app and software development from Riyadh for businesses in Saudi Arabia.",
    heading: "Digital and technology solutions in Saudi Arabia",
    intro: [
      "Izentova develops digital products according to business requirements: professional websites, custom web applications, mobile applications and business software.",
      "We start with who will use it and what they need to do. That decides the screens, the content and the features, and keeps the first release focused.",
      "Izentova applies AI to specific business tasks: answering enquiries, handling routine calls, finding patterns in data and reading images or video.",
      "A useful AI project starts with the task and the data behind it. We agree how results will be checked, and where a person takes over, before anything is relied on. Where both Arabic and English matter, the system needs to be tested in both.",
    ],
    approach: ["Requirements", "User Experience Design", "Development", "Testing", "Launch & Handover"],
    applicationsHeading: "Where digital solutions apply",
    applications: [
      { sector: "Presenting a business", use: "Websites that explain services clearly and give visitors an obvious next step." },
      { sector: "Running a process", use: "Web applications that replace spreadsheets and messages with one shared record." },
      { sector: "Reaching users on phones", use: "Mobile applications for tasks people complete on the move." },
      { sector: "Customer enquiries", use: "A chatbot or voice agent answers common questions and passes the rest to staff." },
      { sector: "Planning and sorting", use: "Models that forecast, classify or flag unusual cases from your data." },
      { sector: "Visual checks", use: "Detecting or tracking objects in images and video, where the conditions allow it." },
    ],
    questionsHeading: "Questions about digital projects",
    faqs: [
      { q: "Do we need a full specification before we start?", a: "No. A description of the users, the problem and the must-have features is enough to begin scoping." },
      { q: "Who maintains the product after launch?", a: "Handover, access and any ongoing maintenance are agreed for each project." },
      { q: "How accurate will it be?", a: "That depends on the task and the data, so we do not quote a figure in advance. A pilot measures it on your own examples." },
      { q: "Can a person take over from a chatbot or voice agent?", a: "Hand-over to people is part of the design: when it happens and what information is passed on." },
    ],
    related: [
      { slug: "project-resource-coordination", anchor: "Project management and operational support", why: "Planning and coordination around a rollout." },
      { slug: "telecommunications", anchor: "Telecommunications and infrastructure", why: "Reliable links for voice and data services." },
    ],
  },
  "construction-technical-services": {
    title: "Construction & Technical Services in Riyadh | Izentova",
    description:
      "Electrical, plumbing and civil works, building finishing, technical installation and site technical support. Contact Izentova in Riyadh, Saudi Arabia.",
    heading: "Construction and technical services in Saudi Arabia",
    intro: [
      "This division covers electrical works, plumbing works, civil works, building finishing, technical installation and site technical support.",
      "The scope, schedule, responsibilities and any approvals required are agreed for each project before work starts.",
    ],
    approach: ["Requirements", "Site Review", "Scope & Schedule", "Execution", "Handover"],
    applicationsHeading: "Where these services apply",
    applications: [
      { sector: "New fit-outs", use: "Electrical, plumbing and finishing work on a space being prepared for use." },
      { sector: "Changes to existing buildings", use: "Civil and technical work planned around people already using the premises." },
      { sector: "Equipment rollouts", use: "Technical installation and on-site support for new equipment." },
    ],
    questionsHeading: "Questions about construction and technical work",
    faqs: [
      { q: "Can we ask for one trade only?", a: "Yes, you can enquire about a single service or several together. The scope is agreed for each project." },
      { q: "What should we send with an enquiry?", a: "The site location, a short description of the work, any drawings you have and the dates you are working to." },
    ],
    related: [
      { slug: "project-resource-coordination", anchor: "Project management and operational support", why: "Planning, providers and reporting around site work." },
      { slug: "telecommunications", anchor: "Telecommunications and infrastructure", why: "Telecom survey and installation, tower works and surveillance systems." },
    ],
  },
  telecommunications: {
    title: "Telecom Infrastructure Services in Saudi Arabia | Izentova",
    description: "Telecom survey and installation, tower and civil works, network integration, CCTV and site handover from Riyadh for organizations in Saudi Arabia.",
    heading: "Telecom infrastructure and network solutions in Saudi Arabia",
    intro: [
      "Izentova works with organizations whose services depend on the network. The work covers the infrastructure itself, the connections between sites and systems, and the coordination needed to change them.",
      "Few networks start from a blank sheet. We plan around the equipment, vendors and processes already in service, so changes can be introduced in stages while the current network keeps running.",
    ],
    approach: ["Site Survey", "Planning", "Installation", "Testing & Integration", "Acceptance & Handover"],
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
      { slug: "project-resource-coordination", anchor: "Project management and operational support", why: "Planning, mobilization and site support for rollout work, through third-party providers." },
      { slug: "construction-technical-services", anchor: "Construction and technical services", why: "Civil and electrical works around an installation." },
    ],
  },
};
