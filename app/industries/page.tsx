import PageHero from "@/components/sections/PageHero";
import Industries from "@/components/sections/Industries";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Industry IT Solutions in Saudi Arabia | Izentova",
  "IT, AI, security and network solutions for telecom, financial services, government, healthcare, energy, retail and technology companies.",
  "/industries"
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Technology that adapts to the industries shaping tomorrow"
        sub="Every sector carries its own constraints, regulations and technical debt. Our approach adapts to them rather than forcing a single template across every client."
      />
      <h2 className="sr-only">Industries we serve</h2>
      <Industries detailed />
      <CTASection />
    </>
  );
}
