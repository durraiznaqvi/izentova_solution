import PageHero from "@/components/sections/PageHero";
import Industries from "@/components/sections/Industries";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Where Our Services Apply | Izentova Solutions",
  "Situations where Izentova's telecom, project coordination, software and AI services can help.",
  "/industries"
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Where our services apply"
        sub="Examples of situations our four services are suited to."
      />
      <h2 className="sr-only">Sectors</h2>
      <Industries />
      <CTASection />
    </>
  );
}
