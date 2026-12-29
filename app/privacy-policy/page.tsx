import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal";
import { legalApproved } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata(
    "Privacy Policy | Izentova Solutions",
    "Learn how Izentova Solutions handles personal data and privacy in accordance with applicable laws in Saudi Arabia.",
    "/privacy-policy"
  ),
  // indexable once the text is approved
  ...(legalApproved ? {} : { robots: { index: false, follow: true } }),
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyPolicy} other={{ label: "Terms of Service", href: "/terms" }} />;
}
