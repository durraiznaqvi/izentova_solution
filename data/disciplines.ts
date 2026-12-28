import type { Solution } from "@/data/solutions";

/** Short labels and ecosystem roles, in the order the layers build on each other. */
export const disciplines: { id: string; visual: Solution["visual"]; short: string; name: string; role: string }[] = [
  { id: "telecommunications", visual: "network", short: "Telecom", name: "Telecommunications",
    role: "Connects sites, users and systems. It is the network everything else runs on." },
  { id: "it-solutions", visual: "infrastructure", short: "IT", name: "IT Infrastructure",
    role: "Provides the cloud, servers and platforms where applications and data live." },
  { id: "artificial-intelligence", visual: "neural", short: "AI", name: "Artificial Intelligence",
    role: "Turns the data on that infrastructure into automation and better decisions." },
  { id: "cybersecurity", visual: "security", short: "Security", name: "Cybersecurity",
    role: "Protects every layer: networks, infrastructure, data and intelligent systems." },
  { id: "consulting", visual: "strategy", short: "Consulting", name: "Technology Consulting",
    role: "Sets the strategy and architecture that tie each layer to business outcomes." },
  { id: "project-resource-coordination", visual: "coordination", short: "Projects", name: "Project & Resource Coordination",
    role: "Coordinates planning, resources, vendors and site support through specialized third-party providers." },
];
