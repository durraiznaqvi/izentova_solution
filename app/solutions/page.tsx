import PageHero from "@/components/sections/PageHero";
import Pillars from "@/components/sections/Pillars";
import HowWeWork from "@/components/sections/HowWeWork";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services: Telecom, Projects, Software & AI | Izentova",
  "Izentova's four services from Riyadh: telecommunications, project and resource coordination, software and digital development, and AI automation.",
  "/solutions"
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        label="Services"
        title="Four services, one focus on execution"
        sub="Telecommunications and project coordination lead our work, supported by software development and practical AI."
      />
      <Pillars />
      <HowWeWork />
      <CTASection />
    </>
  );
}
