import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { termsOfService } from "@/data/legal";
import { legalApproved } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata(
    "Terms of Service | Izentova Solutions",
    "Read the terms governing access to and use of the Izentova Solutions website.",
    "/terms"
  ),
  // indexable once the text is approved
  ...(legalApproved ? {} : { robots: { index: false, follow: true } }),
};

export default function TermsPage() {
  return <LegalPage doc={termsOfService} other={{ label: "Privacy Policy", href: "/privacy-policy" }} />;
}
