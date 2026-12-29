import PageHero from "@/components/sections/PageHero";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Website and App Projects | Izentova Case Studies",
  "Website and mobile app projects designed and built by Izentova Solutions.",
  "/case-studies"
);

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumb="Case Studies"
        label="Our work"
        title="Website and app projects"
        sub="Recent work from our software and digital development service."
      />
      <CaseStudies intro={false} />
      <CTASection />
    </>
  );
}
