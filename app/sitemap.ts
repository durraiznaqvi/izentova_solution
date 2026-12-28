import type { MetadataRoute } from "next";

// add lastModified only from real edit dates
const routes = [
  "",
  "/solutions",
  "/solutions/telecommunications",
  "/solutions/artificial-intelligence",
  "/solutions/it-solutions",
  "/solutions/cybersecurity",
  "/solutions/consulting",
  "/solutions/project-resource-coordination",
  "/industries",
  "/about",
  "/case-studies",
  "/case-studies/zubis-nursery",
  "/case-studies/sports-science-academy",
  "/case-studies/sports-science-academy-app",
  "/insights",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://izentova.com";
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
