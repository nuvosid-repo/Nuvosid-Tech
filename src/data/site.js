// -------------------------------------------------------------
// Global site configuration.
// ⚠️ PLACEHOLDER contact/social values — replace with official
// NUVOSID TECH details before launch.
// -------------------------------------------------------------
export const site = {
  name: "NUVOSID TECH",
  shortName: "Nuvosid",
  tagline: "THINK SUCCESS. THINK GROWTH. THINK NUVOSID.",
  description:
    "NUVOSID TECH transforms ambitious ideas into powerful digital experiences through innovative technology, creative thinking and intelligent solutions.",
  url: "https://www.nuvosidtech.com", // placeholder
  contact: {
    email: "nuvosid.tech@gmail.com",
    phones: ["+91 88244 70143", "+91 96362 12273"],
    location: "421–425 S.M. Lodha Complex, Near Court Circle, Udaipur\u00a0–\u00a0313001, Rajasthan, India",
  },
  social: [
    { label: "LinkedIn", icon: "linkedin", href: "#" },
    { label: "X (Twitter)", icon: "x", href: "#" },
    { label: "Instagram", icon: "instagram", href: "#" },
    { label: "GitHub", icon: "github", href: "#" },
  ],
};

// Main navigation — every item is its own route.
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Work", href: "/our-work" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "/services#website-development" },
      { label: "Web Applications", href: "/services#web-application-development" },
      { label: "AI & Automation", href: "/services#ai-automation" },
      { label: "Cloud Solutions", href: "/services#cloud-solutions" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
