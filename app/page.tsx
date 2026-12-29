import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Hero from "@/components/sections/Hero";
import Pillars from "@/components/sections/Pillars";
import HowWeWork from "@/components/sections/HowWeWork";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";
import Faq from "@/components/sections/Faq";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = pageMetadata(
  "Projects, Digital, Construction & Telecom | Izentova",
  "Riyadh company for project management, digital and technology solutions, construction and technical services, and telecom infrastructure in Saudi Arabia.",
  "/"
);

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <HowWeWork />
      <CaseStudies />
      <Faq />
      <CTASection />
      <ContactSection />
    </>
  );
}
