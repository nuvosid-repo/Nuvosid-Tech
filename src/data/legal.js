// ⚠️ TEMPLATE LEGAL COPY — generic starting point only, not legal advice.
// Must be reviewed by a qualified advisor and adapted to NUVOSID TECH's
// jurisdiction, data practices and service terms before launch.
import { site } from "./site";

export const LEGAL_UPDATED = "To be confirmed";

export const privacySections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      `This Privacy Policy explains how ${site.name} ("we", "us") collects, uses and protects personal information when you visit our website or contact us about our services.`,
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: [
      "We only collect information that you choose to share with us or that is needed to run the website:",
      [
        "Contact details you provide — such as your name, email address, company and project details.",
        "Newsletter sign-ups — your email address, if you subscribe.",
        "Technical data — such as browser type, device and pages visited, collected through standard server logs or analytics.",
      ],
    ],
  },
  {
    id: "how-we-use",
    title: "How we use information",
    body: [
      [
        "To respond to enquiries and provide proposals or services you request.",
        "To send updates you have opted in to receive (you can unsubscribe at any time).",
        "To maintain, secure and improve the website.",
      ],
      "We do not sell your personal information.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing and processors",
    body: [
      "We may share information with trusted service providers (for example hosting, email and analytics providers) who process it on our behalf and under appropriate safeguards, or where required by law.",
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    body: [
      "We keep personal information only for as long as needed for the purposes described above, or as required by applicable law.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal information. To make a request, contact us using the details below.",
    ],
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
      `By accessing or using the ${site.name} website you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
    ],
  },
  {
    id: "use-of-website",
    title: "Use of the website",
    body: [
      "You agree to use the website lawfully and not to interfere with its operation, security or other users' access.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: [
      `All content on this website — including text, graphics, logos and code — belongs to ${site.name} or its licensors unless stated otherwise, and may not be reused without permission.`,
    ],
  },
  {
    id: "services",
    title: "Services and proposals",
    body: [
      "Information on this website is provided for general purposes. Any project, pricing or delivery commitments are governed by a separate written agreement between you and us.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      "The website is provided \"as is\". To the extent permitted by law, we are not liable for any indirect or consequential loss arising from its use.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    body: ["The website may link to third-party sites. We are not responsible for their content or practices."],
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
