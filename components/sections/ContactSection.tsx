import ContactForm from "@/components/forms/ContactForm";
import ContactNotice from "@/components/sections/ContactNotice";
import { contactFormEnabled } from "@/lib/contact-status";
import { site } from "@/lib/site";

export default function ContactSection({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section id="contact" className={page ? "section" : "section section-soft"}>
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow">{page ? "Contact our Riyadh office" : "Get in touch"}</p>
          <Title className={`display mt-4 ${page ? "h1" : "h2"}`}>Let&apos;s engineer what&apos;s next</Title>
          <p className="mt-5 max-w-[400px] text-[var(--muted)]">
            Tell us about the problem you&apos;re solving. A specialist from the relevant discipline
            will follow up, typically within one business day.
          </p>
          <dl className="mt-9 space-y-5 text-[15px]">
            <div>
              <dt className="text-xs text-[var(--muted)]">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="font-semibold text-[var(--ink)] hover:text-[var(--green)]">{site.email}</a></dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Phone</dt>
              <dd><a href={site.phoneHref} className="font-semibold text-[var(--ink)] hover:text-[var(--green)]">{site.phone}</a></dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Office</dt>
              <dd className="font-semibold text-[var(--ink)]">
                <address className="not-italic">
                  {site.address.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
                {site.mapUrl && (
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="arrow-link mt-2">
                    View on Google Maps
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </div>
        {contactFormEnabled ? (
          <div className="self-start rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-9">
            <ContactForm />
          </div>
        ) : (
          <ContactNotice heading={page ? "h2" : "h3"} />
        )}
      </div>
    </section>
  );
}
