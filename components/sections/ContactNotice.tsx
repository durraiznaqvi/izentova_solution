import { Mail } from "lucide-react";
import { site } from "@/lib/site";

/** Shown in place of the contact form while it is switched off. */
export default function ContactNotice({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <div className="self-start rounded-[var(--radius)] border border-[var(--line)] bg-[var(--soft)] p-6 sm:p-9">
      <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--green)]">
        <Mail size={22} strokeWidth={1.7} />
      </span>
      <Heading className="display mt-6 text-2xl text-[var(--deep)] sm:text-[28px]">
        We&apos;re Updating Our Contact Experience
      </Heading>
      <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink)]">
        Our contact form is temporarily unavailable while we update our privacy information and
        disclosures. We appreciate your understanding and look forward to connecting with you.
      </p>
      <div className="mt-7 border-t border-[var(--line)] pt-6">
        <p className="text-sm text-[var(--ink)]">For business enquiries, please contact us directly by email:</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-2 inline-block break-all text-lg font-semibold text-[var(--green)] underline underline-offset-4 hover:text-[var(--deep)]"
        >
          {site.email}
        </a>
      </div>
    </div>
  );
}
