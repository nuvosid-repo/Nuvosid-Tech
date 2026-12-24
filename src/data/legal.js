// ---------------------------------------------------------------------------
// Privacy Policy and Terms & Conditions — DRAFT FOR LEGAL REVIEW
// ---------------------------------------------------------------------------
// This copy describes how the website actually works (contact form → email,
// newsletter sign-up, server logs, theme preference in local storage) and the
// published service conditions. It is NOT legal advice and has not been reviewed.
//
// Until LEGAL_REVIEWED is set to true:
//   • `npm run dev`            → the draft is shown with a "Draft for review" banner
//   • production (`next start`) → a short holding notice is shown instead
//
// Needs confirmation / lawyer review before publishing:
//   1. Registered legal name and entity type of NUVOSID Technology (and GSTIN, if any)
//   2. Governing law and jurisdiction (e.g. courts at Udaipur, Rajasthan)
//   3. Compliance with the Digital Personal Data Protection Act, 2023 (consent wording,
//      grievance officer / contact person, response timelines)
//   4. Data retention periods for enquiries, emails and server logs
//   5. Payment terms, taxes (GST), billing cycle, cancellation and refund policy
//   6. Ownership / licensing of deliverables (code, designs, content) after payment
//   7. Effective date ("Last updated")
// ---------------------------------------------------------------------------
import { site } from "./site";

export const LEGAL_REVIEWED = false;
export const LEGAL_UPDATED = ""; // e.g. "1 January 2027" — shown once set

export const privacySections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      `This Privacy Policy explains how ${site.name} ("we", "us", "our"), based in ${site.contact.city}, collects, uses and protects personal information when you visit ${site.url.replace(/^https?:\/\//, "")} or contact us about our services.`,
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: [
      "We collect only the information you choose to share with us and the technical information needed to run the website:",
      [
        "Enquiry details you submit through our contact form — your name, email address, phone number, company name, the service you need, your estimated budget and your project description.",
        "Your email address, if you sign up for updates in the website footer.",
        "Information you share when you email or call us.",
        "Technical information recorded automatically by our web server, such as your IP address, browser type, the pages you request and the date and time of the request.",
      ],
    ],
  },
  {
    id: "how-we-use",
    title: "How we use information",
    body: [
      [
        "To respond to your enquiry, understand your requirements and prepare a proposal or quote.",
        "To provide the services you engage us for and communicate with you about them.",
        "To send updates you have signed up for. You can ask us to stop at any time.",
        "To keep the website secure and working properly, including preventing spam and misuse of our forms.",
      ],
      "We do not sell your personal information.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: [
      "The website does not use advertising or analytics cookies. It stores your light/dark theme preference in your browser's local storage so the site looks the way you chose on your next visit. You can clear this at any time in your browser settings.",
    ],
  },
  {
    id: "sharing",
    title: "Service providers",
    body: [
      "We use trusted service providers to run the website and handle enquiries — for example, our web hosting provider and our email provider (Google), which delivers form submissions to our inbox. They process information only to provide these services to us. We may also disclose information where required by law.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: [
      "We keep personal information only for as long as it is needed for the purposes described above, or as required by applicable law.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "We take reasonable steps to protect the information we hold, including encrypted (HTTPS) connections to the website. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: [
      "You can ask us to access, correct or delete the personal information we hold about you, or to stop sending you updates. To make a request, contact us using the details below.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: ["We may update this policy from time to time. The latest version will always be available on this page."],
  },
  {
    id: "contact",
    title: "Contact",
    body: [`Questions about this policy can be sent to ${site.contact.email}.`],
  },
];

export const termsSections = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: [
      `By using the ${site.name} website you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
    ],
  },
  {
    id: "use-of-website",
    title: "Use of the website",
    body: [
      "You agree to use the website lawfully and not to interfere with its operation or security, or with other visitors' use of it. Information you submit through our forms must be accurate and must not be misleading.",
    ],
  },
  {
    id: "services",
    title: "Services, quotes and agreements",
    body: [
      "Information on this website is a general description of our services. The exact scope, deliverables, timeline, price and payment terms of any project or package are confirmed separately in writing — in a quote, proposal or agreement — and that document governs our work together.",
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    body: [
      [
        "Software development: every project is quoted individually, based on requirements, technology, complexity, functionality and timeline. We do not publish fixed development prices.",
        "Social Media & Digital Marketing package: ₹50,000 per month (service fee).",
        "Complete Branding: a one-time branding fee of ₹70,000, followed by digital marketing at ₹50,000 per month. The one-time fee and the monthly fee are charged separately.",
      ],
      "Prices shown on the website may be revised. Taxes, payment terms and billing details will be set out in your quote or agreement.",
    ],
  },
  {
    id: "marketing-conditions",
    title: "Digital marketing conditions",
    body: [
      [
        "Advertising budgets for Meta (Facebook and Instagram) and Google are not included in our service fees and are paid separately by the client.",
        "Professional camera shoots are currently available only within Udaipur.",
        "We do not guarantee any particular number of followers, sales, leads or advertising results. Results depend on many factors outside our control.",
        "Advertising and social media platforms apply their own policies. We are not responsible for platform decisions such as ad rejections or account restrictions.",
      ],
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: [
      `The content of this website — including text, graphics, logos and code — belongs to ${site.name} or its licensors and may not be reused without permission. Ownership of work we create for clients is set out in the relevant agreement.`,
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      'The website is provided "as is" for general information. To the extent permitted by law, we are not liable for any indirect or consequential loss arising from its use.',
    ],
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    body: ["The website may link to third-party websites. We are not responsible for their content or practices."],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: ["We may update these terms from time to time. The latest version will always be available on this page."],
  },
  {
    id: "contact",
    title: "Contact",
    body: [`Questions about these terms can be sent to ${site.contact.email}.`],
  },
];
