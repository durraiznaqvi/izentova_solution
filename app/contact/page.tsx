import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactSection from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Get in touch with Izentova Solutions to discuss telecommunications, AI, IT, cybersecurity or consulting.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <div className="wrap pt-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      </div>
      <div className="[&>section]:!pt-4">
        <ContactSection page />
      </div>
    </>
  );
}
