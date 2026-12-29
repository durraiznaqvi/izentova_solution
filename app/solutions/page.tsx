import PageHero from "@/components/sections/PageHero";
import Pillars from "@/components/sections/Pillars";
import HowWeWork from "@/components/sections/HowWeWork";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services: Projects, Digital, Construction, Telecom | Izentova",
  "Izentova's four divisions from Riyadh: project management and operational support, digital and technology solutions, construction and technical services, and telecommunications infrastructure.",
  "/solutions"
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        label="Services"
        title="Four divisions, one focus on execution"
        sub="Project management and operational support, digital technology, construction and technical services, and telecom infrastructure."
      />
      <Pillars />
      <HowWeWork />
      <CTASection />
    </>
  );
}
