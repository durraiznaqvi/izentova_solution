/*
 * DRAFT legal text. Not reviewed or approved by counsel.
 * [[...]] marks something that management or counsel must confirm. Publication is blocked while any remain.
 */
import { legalApproved } from "@/lib/legal";

export type Block = string | { list: string[] } | { panel: string };
export type LegalSection = { id: string; title: string; blocks: Block[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "Izentova Solutions respects the privacy of individuals who visit our website and is committed to handling personal data responsibly and in accordance with applicable laws and regulations in the Kingdom of Saudi Arabia.",
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      blocks: [
        "This website, izentova.com, is operated by Izentova Solutions [[registered legal entity name and Commercial Registration number]], located at 201, Omer bin Abdulaziz, Al Zehra Dist., Riyadh 12211, Saudi Arabia [[this is the registered address]]. Izentova Solutions is the controller of the personal data described in this policy [[that this entity is the controller]].",
        "This policy explains what personal data we process about visitors to the website and people who contact us, why we process it, and the rights available to them.",
        "It is prepared with reference to the Personal Data Protection Law issued by Royal Decree No. M/19 and amended by Royal Decree No. M/148 (the PDPL), its Implementing Regulation, and the Regulation on Personal Data Transfer outside the Kingdom. The Saudi Data and Artificial Intelligence Authority (SDAIA) is the competent authority.",
      ],
    },
    {
      id: "data-we-collect",
      title: "Personal data we collect",
      blocks: [
        "What we collect depends on how you use the website.",
        "When you email or telephone us, we receive the details you choose to give, such as your name, email address, telephone number, company name, country and the content of your enquiry, together with ordinary message information such as the date and time.",
        "When you visit the website, our hosting provider processes technical information needed to deliver pages and protect the service, such as your IP address, browser and device type, the page requested and the time of the request.",
        "The contact form on the website is currently unavailable. If it is made available again, it will ask for your name, business email address, company name, service of interest and message, which are required, and your telephone number and country, which are optional. Your IP address is also used briefly to limit abuse of the form; our own security records keep only a shortened, scrambled form of it.",
        "We do not ask for sensitive personal data. Please do not include it in an enquiry.",
      ],
    },
    {
      id: "how-we-collect",
      title: "How we collect, store and destroy it",
      blocks: [
        "We collect personal data directly from you when you contact us, and automatically when your browser requests a page from the website.",
        "Enquiries are held in our business email system [[Microsoft 365, the tenant's data location, and any CRM or other copy]]. Technical logs are held by our hosting provider for its own limited log periods [[the log retention of the hosting plan in use]].",
        "When data is no longer needed, it is deleted or destroyed, unless the law requires or permits us to keep it [[approve the deletion procedure and who carries it out]].",
      ],
    },
    {
      id: "purposes",
      title: "How we use personal data",
      blocks: [
        "We use personal data to:",
        { list: [
          "respond to business enquiries and provide the information you ask for;",
          "communicate with prospective and existing clients about their enquiries;",
          "operate, maintain and improve the website;",
          "protect the website and our communication channels against abuse, fraud and security threats; and",
          "meet legal obligations that apply to us.",
        ] },
        "We do not sell personal data [[management to confirm]]. We do not use enquiry details to send marketing messages unless the law allows it and any required consent has been obtained [[current practice]].",
      ],
    },
    {
      id: "legal-basis",
      title: "Legal basis for processing",
      blocks: [
        "The PDPL generally requires consent to process personal data, subject to the cases in which the Law permits processing without it. Depending on the activity, we rely on:",
        { list: [
          "our legitimate interests, for answering business enquiries, running the website and keeping it secure, where no sensitive data is processed and your rights and interests are not prejudiced;",
          "the implementation of a previous agreement to which you are a party;",
          "compliance with another law that applies to us; and",
          "your consent, where none of these applies. [[counsel to confirm the basis for each activity and record any legitimate interest assessment]]",
        ] },
        "Where we rely on consent, we ask for it for a specific purpose before processing. You may withdraw it at any time by emailing contact@izentova.com. Withdrawal does not affect processing carried out before it.",
        "You are not required to give us any personal data to browse the website. If you do not provide the details needed to answer an enquiry, we may be unable to respond.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and analytics",
      blocks: [
        "The website does not currently set cookies, and it does not use analytics, advertising or marketing trackers. Fonts and images are served from the website itself.",
        "If we introduce analytics or other non-essential cookies, we will update this policy first and ask for your choice before they are used.",
      ],
    },
    {
      id: "sharing",
      title: "Data sharing and service providers",
      blocks: [
        "We share personal data only as needed for the purposes above, with providers that process it for us:",
        { list: [
          "website hosting and delivery: Vercel;",
          "business email: Microsoft 365 [[this provider]];",
          "delivery of contact form messages, only if the form is made available again: Resend; and",
          "other authorised providers, such as professional advisers [[list any]].",
        ] },
        "Our domain name is managed through GoDaddy. We may also disclose personal data where the law or a competent authority requires it.",
      ],
    },
    {
      id: "transfers",
      title: "Transfers outside Saudi Arabia",
      blocks: [
        "Some of our providers process personal data outside the Kingdom. The website's server functions currently run in the United States, pages are delivered through a global network, and the form email provider stores data in the United States. [[where business email is stored]]",
        "We transfer or disclose personal data outside the Kingdom only in accordance with Article 29 of the PDPL and the Regulation on Personal Data Transfer outside the Kingdom, including, where required, appropriate safeguards and a risk assessment, and limited to the minimum data needed. [[counsel to determine the transfer mechanism for each provider, complete the risk assessments and put the required contracts in place before publication]]",
      ],
    },
    {
      id: "retention",
      title: "Data retention",
      blocks: [
        "We keep personal data only for as long as necessary for the purpose for which it was collected, subject to legal obligations and retention requirements that apply to us. When that purpose ends, we destroy it without undue delay unless the law requires us to keep it. [[management to approve retention periods for enquiries, email and logs]]",
      ],
    },
    {
      id: "security",
      title: "Data security",
      blocks: [
        "Measures in place on the website include encrypted connections (HTTPS), browser security headers, and keeping service credentials out of the website's public code. The contact form also includes server-side validation and limits on repeated submissions.",
        "[[organisational and administrative measures, such as access control and multi-factor sign-in for email and hosting accounts, before describing them]]",
        "No method of transmission or storage is completely secure. If a personal data breach occurs, we will notify SDAIA and affected individuals where the PDPL and its Implementing Regulation require it.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      blocks: [
        "Under the PDPL and its Implementing Regulation, you have the right to:",
        { list: [
          "be informed of the legal basis and purpose of collecting your personal data;",
          "access your personal data;",
          "obtain a copy of it in a readable and clear format;",
          "ask us to correct, complete or update it;",
          "ask us to destroy it when it is no longer needed; and",
          "withdraw consent, where processing is based on consent.",
        ] },
        "These rights are subject to the conditions and exceptions in the law and its regulations. We respond to requests within the periods the Implementing Regulation sets. We may need to verify your identity before acting.",
      ],
    },
    {
      id: "requests",
      title: "Requests and complaints",
      blocks: [
        { panel: "To exercise a right or raise a privacy concern, email contact@izentova.com with the subject “Privacy request”. Tell us who you are, what you are asking for, and how we can reply." },
        "If you are not satisfied with our handling of your personal data, you may submit a complaint to SDAIA in accordance with the PDPL and its Implementing Regulation, including through the National Data Governance Platform.",
        "[[counsel to assess whether a Personal Data Protection Officer and registration on the National Register of Controllers are required]]",
      ],
    },
    {
      id: "children",
      title: "Children's privacy",
      blocks: [
        "This website presents business services and is not directed at children [[that this entity is the controller]]. The PDPL and its Implementing Regulation require a legal guardian to act for a person who lacks full legal capacity. If you believe a child has given us personal data, contact us so that the guardian's rights can be exercised and the data handled appropriately.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: ["We may update this policy when our website practices or the applicable requirements change. The current version is published on this page. Where the law requires further notice or consent, we will provide or obtain it."],
    },
  ],
};

export const termsOfService: LegalDoc = {
  title: "Terms of Service",
  intro: "These Terms govern access to and use of the Izentova Solutions website, izentova.com.",
  sections: [
    { id: "acceptance", title: "Acceptance of Terms", blocks: ["By accessing or using this website, you agree to these Terms. If you do not agree, please do not use it. These Terms do not limit any right that applicable law gives you and that cannot be waived."] },
    {
      id: "about",
      title: "About Izentova",
      blocks: [
        "Izentova Solutions is a business based in Riyadh, Saudi Arabia, presenting services in project management and operational support, digital and technology solutions, construction and technical services, and telecommunications infrastructure.",
        "[[registered legal name, legal form, Commercial Registration number and, if applicable, VAT registration number]]",
        "Address: 201, Omer bin Abdulaziz, Al Zehra Dist., Riyadh 12211, Saudi Arabia. Email: contact@izentova.com. Telephone: +966 50 334 6039.",
      ],
    },
    {
      id: "use",
      title: "Website use",
      blocks: [
        "You may use the website for lawful purposes. You must not:",
        { list: [
          "gain or attempt to gain unauthorised access to the website, its servers or connected systems;",
          "introduce malicious code, or attack, probe or overload the website;",
          "misuse its forms or communication channels, including to send spam, unlawful or misleading content;",
          "copy or redistribute its content without authorisation; or",
          "interfere with the operation of the website.",
        ] },
        "Unlawful acts involving information systems may also be offences under the Anti-Cyber Crime Law issued by Royal Decree No. M/17.",
      ],
    },
    {
      id: "information",
      title: "Website information and services",
      blocks: [
        "Content on this website is general business information. A description of a service is not an offer capable of acceptance and does not by itself create a service agreement.",
        "Project scope, pricing, deliverables, timelines, responsibilities and commercial obligations are established only in a separate signed agreement or other valid contract. If that contract conflicts with these Terms, the contract prevails for the services it covers.",
      ],
    },
    { id: "third-parties", title: "Third-party service providers", blocks: ["Some services or resources may be provided through specialised third-party service providers. Izentova does not necessarily own those resources or directly employ those personnel. Responsibilities and contractual arrangements are governed by the relevant agreements."] },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        "Unless stated otherwise, the Izentova name, logo and brand identity, the website design, text, graphics and other original materials belong to Izentova or are used with permission [[ownership, including the logo and any material created by others]]. Third-party names and marks belong to their owners.",
        "You may view the website and print extracts for your own reference. Other copying, reproduction, distribution or commercial use requires prior written permission, except where applicable law, including the Copyright Law, allows it.",
      ],
    },
    { id: "links", title: "Third-party websites and links", blocks: ["Links to other websites are provided for convenience. Their operators are responsible for their content and privacy practices. A link is not an endorsement."] },
    { id: "availability", title: "Availability and disclaimers", blocks: ["We make reasonable efforts to keep the website available and its information accurate, but do not guarantee that it will be uninterrupted, error-free or always up to date. We may change, suspend or withdraw any part of it."] },
    {
      id: "liability",
      title: "Limitation of liability",
      blocks: [
        "To the extent permitted by the laws of the Kingdom, Izentova is not liable for indirect or unforeseeable loss arising from use of, or inability to use, this website or from reliance on its general information.",
        "Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for fraud, deliberate wrongdoing or gross negligence, or rights under consumer and data protection law. [[counsel to review enforceability]]",
      ],
    },
    { id: "indemnity", title: "Indemnification", blocks: ["If you use the website unlawfully or in serious breach of the “Website use” section, you are responsible for direct loss and reasonable costs that Izentova incurs as a result, including from third-party claims, to the extent caused by your conduct and permitted by law. [[counsel to review]]"] },
    { id: "privacy", title: "Privacy", blocks: ["Our Privacy Policy explains how we handle personal data: see /privacy-policy."] },
    { id: "law", title: "Governing law and jurisdiction", blocks: ["These Terms are governed by the laws and regulations applicable in the Kingdom of Saudi Arabia. Disputes are referred to the competent courts and authorities in the Kingdom, subject to mandatory jurisdiction rules and applicable law."] },
    { id: "changes", title: "Changes to these Terms", blocks: ["We may update these Terms from time to time. The version published on this page applies from its publication to your later use of the website."] },
    { id: "contact", title: "Contact", blocks: [{ panel: "Questions about these Terms: contact@izentova.com" }] },
  ],
};

if (legalApproved && JSON.stringify([privacyPolicy, termsOfService]).includes("[["))
  throw new Error("Legal text is marked approved but still has [[items to confirm]] in data/legal.ts.");
