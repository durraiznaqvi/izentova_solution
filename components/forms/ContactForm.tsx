"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { submitContactForm } from "@/lib/contact-adapter";
import { clean, limits, services, validate, type Field, type FieldErrors } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState("");
  const sending = useRef(false);
  const attempt = useRef({ content: "", id: "", at: 0 });
  const openedAt = useRef(0);

  const started = () => {
    openedAt.current ||= Date.now();
  };

  function showErrors(form: HTMLFormElement, next: FieldErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !!first;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const values = clean(data);
    setFailure("");
    if (showErrors(form, validate(values))) return;

    sending.current = true;
    setBusy(true);
    const content = JSON.stringify(values);
    if (attempt.current.content !== content)
      // randomUUID needs https; the server makes its own id if this is empty
      attempt.current = { content, id: crypto.randomUUID?.() ?? "", at: Date.now() };
    const result = await submitContactForm({
      ...values,
      website: String(data.website ?? ""),
      submissionId: attempt.current.id,
      submittedAt: attempt.current.at,
      elapsed: openedAt.current ? Date.now() - openedAt.current : 0,
    });
    sending.current = false;
    setBusy(false);

    // the form stays mounted on failure, so nothing typed is lost
    if (result.ok) {
      track("generate_lead", { form: "contact", page: window.location.pathname });
      setSent(true);
    }
    else if (result.fields) showErrors(form, result.fields);
    else
      setFailure(
        result.error ??
          `We couldn't send your message right now. Please try again or email ${site.email} directly.`
      );
  }

  if (sent) {
    return (
      <div
        role="status"
        tabIndex={-1}
        ref={(node) => node?.focus({ preventScroll: true })}
        className="py-12 text-center outline-none"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--soft)] text-[var(--green)]">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl">Thank you for contacting Izentova!</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15px] text-[var(--muted)]">
          Your enquiry has been received successfully. Our team will review your message and get back
          to you.
        </p>
        <button
          type="button"
          onClick={() => {
            attempt.current = { content: "", id: "", at: 0 };
            openedAt.current = 0;
            setSent(false);
          }}
          className="btn btn-ghost mt-7"
        >
          Send another message
        </button>
      </div>
    );
  }

  const props = (name: Field) => ({
    id: name,
    name,
    className: "input",
    maxLength: limits[name as keyof typeof limits],
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} role="alert" className="field-error">{errors[name]}</p>
    );
  const optional = <span className="font-normal text-[var(--muted)]"> (optional)</span>;

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={started}
      onPointerDown={started}
      noValidate
      method="post"
      aria-busy={busy}
      className="grid gap-5 sm:grid-cols-2"
    >
      <div className="field">
        <label htmlFor="name">Full Name</label>
        <input {...props("name")} required autoComplete="name" placeholder="Your full name" />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Business Email</label>
        <input {...props("email")} required type="email" autoComplete="email" placeholder="you@company.com" />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="company">Company Name</label>
        <input {...props("company")} required autoComplete="organization" placeholder="Your organization" />
        {error("company")}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone Number{optional}</label>
        <input {...props("phone")} type="tel" autoComplete="tel" placeholder="+966 50 000 0000" />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="country">Country{optional}</label>
        <input {...props("country")} autoComplete="country-name" placeholder="Saudi Arabia" />
        {error("country")}
      </div>
      <div className="field">
        <label htmlFor="service">Service Interested In</label>
        <select {...props("service")} required defaultValue="">
          <option value="" disabled>Select a service</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
        {error("service")}
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="message">Message</label>
        <textarea {...props("message")} required rows={5} placeholder="Tell us about your project or challenge" />
        {error("message")}
      </div>
      {/* honeypot: off screen and hidden from assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {failure && (
        <p role="alert" className="form-failure sm:col-span-2">{failure}</p>
      )}
      <button type="submit" disabled={busy} className="btn btn-primary sm:col-span-2">
        {busy ? "Sending…" : <>Send Message <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
      </button>
    </form>
  );
}
