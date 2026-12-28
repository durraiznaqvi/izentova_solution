/**
 * Long-form copy for each solution page. It describes the services already listed
 * on the site and makes no claims about clients, results or certifications.
 */
export type ServiceContent = {
  title: string;
  description: string;
  heading: string;
  intro: string[];
  applicationsHeading?: string;
  applications?: { sector: string; use: string }[];
  questionsHeading?: string;
  faqs?: { q: string; a: string }[];
  /** Ordered delivery stages, where a service is run as a process. */
  approach?: string[];
  related: { slug: string; anchor: string; why: string }[];
};

export const serviceContent: Record<string, ServiceContent> = {
  telecommunications: {
    title: "Telecom Solutions in Saudi Arabia | Izentova",
    description:
      "Telecom solutions from Riyadh: network modernization, OSS/BSS, 5G planning and network automation for operators and enterprises in Saudi Arabia.",
    heading: "Telecom network and OSS/BSS engineering from Riyadh",
    intro: [
      "Izentova works with organizations in Saudi Arabia whose services depend on the network: operators, and enterprises running connectivity across many sites. The work covers the network itself and the business and operations systems around it.",
      "Modernization rarely starts from a blank sheet. We plan around the equipment, vendors and processes already in service, so that new architecture can be introduced in stages while the current network keeps running.",
    ],
    applicationsHeading: "Where telecom solutions apply",
    applications: [
      { sector: "Telecom operators", use: "Moving provisioning, assurance and billing onto OSS/BSS platforms that share data, and automating routine network operations." },
      { sector: "Energy and utilities", use: "Connectivity and monitoring for distributed sites that need to stay reachable and controllable." },
      { sector: "Government and large enterprises", use: "Network infrastructure connecting offices, data centres and cloud services, with visibility across all of them." },
    ],
    questionsHeading: "Questions about telecom projects",
    faqs: [
      { q: "Can a network be modernized without replacing everything at once?", a: "Usually, yes. The work is sequenced by dependency and risk, with old and new running side by side until each service has moved and been checked." },
      { q: "What is the difference between OSS and BSS?", a: "Operations support systems run the network: inventory, provisioning, fault and performance management. Business support systems handle the customer side: orders, charging and billing. Many delays come from the two not sharing data." },
      { q: "What should we prepare before a first conversation?", a: "A short description of the network and the systems around it, what is causing the most difficulty, and any deadlines you are working to." },
    ],
    related: [
      { slug: "it-solutions", anchor: "Cloud and systems integration services", why: "Cloud platforms and integration that cloud-native network functions rely on." },
      { slug: "cybersecurity", anchor: "Network security services", why: "Segmentation, monitoring and protection for the network being modernized." },
      { slug: "artificial-intelligence", anchor: "AI automation for operations", why: "Using operational data to automate repetitive network workflows." },
      { slug: "project-resource-coordination", anchor: "Project and site coordination", why: "Planning, mobilization and site support for rollout work, through third-party providers." },
    ],
  },
  "artificial-intelligence": {
    title: "AI Solutions Company in Saudi Arabia | Izentova",
    description:
      "Enterprise AI from Riyadh: AI consulting, generative AI, AI agents, workflow automation and machine learning for organizations in Saudi Arabia.",
    heading: "Enterprise AI development and automation in Saudi Arabia",
    intro: [
      "Izentova helps organizations in Riyadh and across Saudi Arabia turn an interest in AI into systems people use in daily work: assistants that answer from company knowledge, agents that carry out repetitive steps, and models that support forecasting and decisions.",
      "A useful AI project starts with a specific task and the data behind it. We look at where that data lives, who may see it and how results will be checked before choosing a model. For many teams, Arabic and English content both matter, and that shapes how a system should be designed and tested.",
    ],
    applicationsHeading: "Where enterprise AI applies",
    applications: [
      { sector: "Financial services", use: "Document handling and internal knowledge search, with access controls and a record of what the system did." },
      { sector: "Healthcare", use: "Reducing administrative work around records and scheduling, with people reviewing outputs that affect care." },
      { sector: "Retail", use: "Demand forecasting and operational insight from sales and stock data." },
      { sector: "Government and public sector", use: "Assistants that help staff find policies and process requests consistently." },
    ],
    questionsHeading: "Questions about AI projects",
    faqs: [
      { q: "Where should an organization start with AI?", a: "With one workflow that is frequent, measurable and tolerant of review. A small pilot against agreed measures shows more than a broad strategy document on its own." },
      { q: "Do we need our data cleaned up first?", a: "Not all of it. The data behind the chosen task needs to be accessible, reasonably accurate and permitted for that use. Gaps found there set the first steps." },
      { q: "Can AI work with Arabic documents and users?", a: "Modern language models handle Arabic, but quality varies by model and task. It should be tested on your own documents and questions before being relied on." },
    ],
    related: [
      { slug: "it-solutions", anchor: "IT infrastructure and data platforms", why: "The platforms, integration and operations that AI systems run on." },
      { slug: "consulting", anchor: "Technology strategy consulting", why: "Choosing which AI opportunities to fund, and in what order." },
      { slug: "cybersecurity", anchor: "Cloud security and access control", why: "Keeping company data protected when models can reach it." },
    ],
  },
  "it-solutions": {
    title: "IT Services and Infrastructure in Riyadh | Izentova",
    description:
      "IT services in Riyadh: enterprise infrastructure, cloud migration, managed IT, DevOps and systems integration for organizations in Saudi Arabia.",
    heading: "IT infrastructure, cloud and managed services in Riyadh",
    intro: [
      "Izentova provides IT solutions to organizations in Riyadh and elsewhere in Saudi Arabia that need their technology foundations to be dependable: infrastructure, cloud platforms, the applications on top of them and the connections between them.",
      "Some engagements build something new. More often they modernize what is already there: retiring fragile systems, moving suitable workloads to the cloud, and making day-to-day operation predictable through monitoring and automation.",
    ],
    applicationsHeading: "Where IT solutions apply",
    applications: [
      { sector: "Growing companies", use: "Workplace technology, identity and cloud foundations that can expand without being rebuilt." },
      { sector: "Enterprises", use: "Systems integration so that applications and data stop being copied by hand between departments." },
      { sector: "Technology companies and startups", use: "Cloud infrastructure and DevOps practices that keep releases frequent and recoverable." },
    ],
    questionsHeading: "Questions about IT projects",
    faqs: [
      { q: "Should everything move to the cloud?", a: "No. Each workload is judged on cost, performance, data location requirements and how much it would need to change. Some belong on premises or in a mixed arrangement." },
      { q: "What do managed IT services include?", a: "Ongoing monitoring, maintenance and improvement of the systems agreed in scope. Coverage hours and response targets are set out per engagement." },
      { q: "Can you integrate systems we already use?", a: "Integration is planned around the applications you keep. The starting point is which data has to move between them, how often, and what happens when a transfer fails." },
    ],
    related: [
      { slug: "cybersecurity", anchor: "Cybersecurity for cloud and infrastructure", why: "Security designed into infrastructure rather than added afterwards." },
      { slug: "consulting", anchor: "Enterprise architecture consulting", why: "A target architecture and roadmap before large changes." },
      { slug: "artificial-intelligence", anchor: "AI and workflow automation", why: "Building on reliable data and platforms." },
      { slug: "project-resource-coordination", anchor: "Project and vendor coordination", why: "Coordinating suppliers, resources and schedules around implementation work." },
    ],
  },
  cybersecurity: {
    title: "Cybersecurity Services in Riyadh | Izentova",
    description:
      "Cybersecurity from Riyadh: security assessments, architecture, network and cloud security, identity and access, and monitoring for Saudi organizations.",
    heading: "Cybersecurity architecture and assessment in Riyadh",
    intro: [
      "Izentova helps organizations in Saudi Arabia understand where they are exposed and reduce that exposure in a sensible order. The work spans strategy and architecture, network and cloud security, identity, and monitoring.",
      "Organizations in the Kingdom may have obligations under national cybersecurity controls, sector regulators and the Personal Data Protection Law. Which of them apply depends on the organization, and it is worth settling early, because it affects the design.",
    ],
    applicationsHeading: "Where cybersecurity services apply",
    applications: [
      { sector: "Financial services", use: "Access control, segmentation and monitoring around systems that handle money and customer data." },
      { sector: "Healthcare", use: "Protecting patient data and the clinical systems that cannot simply be switched off to patch." },
      { sector: "Government and critical operations", use: "Security architecture for long-lived systems, with clear ownership of each control." },
    ],
    questionsHeading: "Questions about security work",
    faqs: [
      { q: "What is the difference between a security assessment and monitoring?", a: "An assessment is a review at a point in time that finds gaps and ranks them. Monitoring watches systems continuously so that suspicious activity is noticed and acted on." },
      { q: "Where should we begin?", a: "With an inventory of what matters most, then identity, backups and exposed services. These usually show the most urgent gaps." },
      { q: "Can any provider guarantee we will not be breached?", a: "No. Good security lowers the likelihood and the damage, and prepares you to respond. Treat any guarantee with caution." },
    ],
    related: [
      { slug: "it-solutions", anchor: "Cloud infrastructure and migration", why: "The environment most controls are built into." },
      { slug: "telecommunications", anchor: "Telecom network modernization", why: "Securing carrier and multi-site networks as they change." },
      { slug: "consulting", anchor: "Security strategy and roadmaps", why: "Turning findings into a funded, sequenced plan." },
    ],
  },
  consulting: {
    title: "IT and Technology Consulting in Riyadh | Izentova",
    description:
      "Technology consulting in Riyadh: digital transformation, IT strategy, enterprise architecture and roadmaps for organizations in Saudi Arabia.",
    heading: "Digital transformation and IT consulting in Riyadh",
    intro: [
      "Izentova's consultants help leadership teams in Riyadh and across Saudi Arabia decide what to change, why, and in what order. The output is meant to be used: a target architecture, a sequenced roadmap and the reasoning behind each choice.",
      "Transformation programs often align with national ambitions such as Saudi Vision 2030, but they succeed or fail on specifics: the processes being changed, the people who own them and the systems they depend on. That is where the work concentrates.",
    ],
    applicationsHeading: "When technology consulting helps",
    applications: [
      { sector: "Before a major investment", use: "Testing options and costs before committing to a platform or vendor." },
      { sector: "After growth or merger", use: "Rationalizing overlapping systems and agreeing one direction." },
      { sector: "Stalled programs", use: "Finding what is blocking delivery and re-sequencing around outcomes." },
    ],
    questionsHeading: "Questions about consulting engagements",
    faqs: [
      { q: "What do we receive at the end?", a: "Typically a current-state view, a target architecture, a prioritized roadmap and the decisions needed to start. The exact deliverables are agreed beforehand." },
      { q: "Do you only advise, or also build?", a: "Both are possible. Our other disciplines cover engineering and operations, and you can also take a roadmap to your own teams or other suppliers." },
      { q: "How is success measured?", a: "Against business measures agreed at the start, such as time to deliver a service, cost to run a system or risk removed." },
    ],
    related: [
      { slug: "artificial-intelligence", anchor: "AI consulting and development", why: "Assessing where AI earns a place on the roadmap." },
      { slug: "it-solutions", anchor: "IT infrastructure modernization", why: "Delivering the foundations the plan depends on." },
      { slug: "cybersecurity", anchor: "Security architecture services", why: "Building risk and regulation into the plan." },
      { slug: "project-resource-coordination", anchor: "Project and resource coordination", why: "Turning an agreed roadmap into coordinated activity." },
    ],
  },
  "project-resource-coordination": {
    title: "Project Management & Resource Coordination | Izentova Riyadh",
    description:
      "Izentova provides project planning, resource coordination, subcontractor management, vendor management and operational support in Riyadh, Saudi Arabia.",
    heading: "Project coordination in Riyadh and across Saudi Arabia",
    intro: [
      "Izentova supports organizations with structured project coordination, resource planning, subcontractor and vendor management, and site operational support through specialized third-party service providers.",
    ],
    approach: [
      "Project Planning",
      "Resource Coordination",
      "Vendor & Subcontractor Alignment",
      "Operational Monitoring",
      "Performance Reporting",
    ],
    related: [
      { slug: "consulting", anchor: "Technology strategy and roadmaps", why: "Deciding what to deliver, and in what order." },
      { slug: "it-solutions", anchor: "IT infrastructure and systems integration", why: "Engineering services for the technology within a project." },
      { slug: "telecommunications", anchor: "Telecom infrastructure", why: "Network design and integration for connectivity projects." },
    ],
  },
};
