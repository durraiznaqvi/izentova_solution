import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactSection from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact Izentova in Riyadh | Project and Service Enquiries",
  "Contact Izentova Solutions in Al Zehra, Riyadh. Call +966 50 334 6039, email contact@izentova.com or send an enquiry about projects, software, construction or telecom.",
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
