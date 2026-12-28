import PageHero from "@/components/sections/PageHero";
import Industries from "@/components/sections/Industries";
import CTASection from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Industries",
  "Technology built for telecommunications, financial services, government, healthcare, energy, retail, enterprise and technology companies.",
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
      <Industries detailed />
      <CTASection />
    </>
  );
}
