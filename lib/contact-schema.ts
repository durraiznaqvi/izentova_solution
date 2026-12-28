/** Field rules shared by the contact form and the API route, so they cannot drift apart. */

export const services = [
  "Telecommunications",
  "Artificial Intelligence",
  "IT Solutions",
  "Cybersecurity",
  "Technology Consulting",
  "Project & Resource Coordination Services",
  "Other",
] as const;

export const limits = { name: 100, email: 254, company: 150, phone: 30, country: 60, message: 5000 };

export type Field = "name" | "email" | "company" | "phone" | "country" | "service" | "message";
export type ContactValues = Record<Field, string>;
export type FieldErrors = Partial<Record<Field, string>>;

// Deliberately strict: no spaces, commas, quotes or angle brackets, so it is safe as a Reply-To.
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

/** Trims, removes control characters, and keeps line breaks only in the message. */
export function clean(input: Record<string, unknown>): ContactValues {
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const line = (v: unknown) => text(v).replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, " ").trim();
  return {
    name: line(input.name),
    email: line(input.email),
    company: line(input.company),
    phone: line(input.phone),
    country: line(input.country),
    service: line(input.service),
    message: text(input.message)
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0009\u000B-\u001F\u007F]+/g, " ")
      .trim(),
  };
}

export function validate(v: ContactValues): FieldErrors {
  const e: FieldErrors = {};
  if (v.name.length < 2) e.name = "Enter your full name.";
  else if (v.name.length > limits.name) e.name = `Use ${limits.name} characters or fewer.`;

  if (!v.email) e.email = "Enter your business email.";
  else if (v.email.length > limits.email || !EMAIL.test(v.email)) e.email = "Enter a valid email address.";

  if (!v.company) e.company = "Enter your company name.";
  else if (v.company.length > limits.company) e.company = `Use ${limits.company} characters or fewer.`;

  if (v.phone) {
    const digits = v.phone.replace(/\D/g, "").length;
    if (!/^\+?[0-9\s().-]+$/.test(v.phone) || digits < 7 || digits > 15 || v.phone.length > limits.phone)
      e.phone = "Enter a valid phone number, for example +966 50 000 0000.";
  }
  if (v.country.length > limits.country) e.country = `Use ${limits.country} characters or fewer.`;

  if (!(services as readonly string[]).includes(v.service)) e.service = "Select a service.";

  if (v.message.length < 10) e.message = "Tell us a bit more (at least 10 characters).";
  else if (v.message.length > limits.message) e.message = `Use ${limits.message} characters or fewer.`;
  return e;
}
