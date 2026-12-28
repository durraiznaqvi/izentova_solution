import PageHero from "@/components/sections/PageHero";
import Transformation from "@/components/sections/Transformation";
import ServiceCards from "@/components/sections/ServiceCards";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Solutions",
  "Telecommunications, artificial intelligence, IT solutions, cybersecurity and technology consulting from Izentova Solutions.",
  "/solutions"
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Solutions"
        label="Capabilities"
        title="Technology engineered around your ambition"
        sub="Five disciplines, one integrated technology partner: telecommunications, artificial intelligence, IT, cybersecurity and strategy."
      />
      <ServiceCards intro={false} />
      <Transformation />
      <CTASection />
    </>
  );
}
