import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Hero from "@/components/sections/Hero";
import Positioning from "@/components/sections/Positioning";
import Stats from "@/components/sections/Stats";
import ServiceCards from "@/components/sections/ServiceCards";
import Ecosystem from "@/components/sections/Ecosystem";
import TechEcosystem from "@/components/sections/TechEcosystem";
import WhyIzentova from "@/components/sections/WhyIzentova";
import Industries from "@/components/sections/Industries";
import Transformation from "@/components/sections/Transformation";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";
import Faq from "@/components/sections/Faq";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = pageMetadata(
  "IT Solutions Company in Riyadh, Saudi Arabia | Izentova",
  "Izentova Solutions delivers enterprise IT, AI, cybersecurity, telecommunications and technology consulting services in Riyadh, Saudi Arabia.",
  "/"
);

export default function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <Stats />
      <ServiceCards />
      <Ecosystem />
      <TechEcosystem />
      <WhyIzentova />
      <Industries />
      <Transformation />
      <CaseStudies />
      <CTASection />
      <Faq />
      <ContactSection />
    </>
  );
}
