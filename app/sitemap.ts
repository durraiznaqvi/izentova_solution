import type { MetadataRoute } from "next";
import { legalApproved } from "@/lib/legal";

// add lastModified only from real edit dates
const routes = [
  "",
  "/solutions",
  "/solutions/telecommunications",
  "/solutions/project-resource-coordination",
  "/solutions/software-digital-development",
  "/solutions/artificial-intelligence",
  "/industries",
  "/about",
  "/case-studies",
  "/case-studies/zubis-nursery",
  "/case-studies/sports-science-academy",
  "/case-studies/sports-science-academy-app",
  "/insights",
  "/careers",
  "/contact",
  // listed only once the text is approved
  ...(legalApproved ? ["/privacy-policy", "/terms"] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://izentova.com";
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
