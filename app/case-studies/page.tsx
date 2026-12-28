import PageHero from "@/components/sections/PageHero";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Website and App Projects | Izentova Case Studies",
  "Website and app projects from Izentova Solutions, plus AI, telecommunications and cybersecurity engagement areas.",
  "/case-studies"
);

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumb="Case Studies"
        label="Selected impact"
        title="Work engineered across the technology stack"
        sub="Recent website and app projects, followed by further engagement areas where details are shared with prospective clients under confidentiality terms."
      />
      <CaseStudies intro={false} />
      <CTASection />
    </>
  );
}
