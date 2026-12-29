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
  "Telecom, Project Coordination, Software & AI | Izentova",
  "Riyadh company focused on telecommunications, project and resource coordination, software development and practical AI for businesses in Saudi Arabia.",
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
