// -------------------------------------------------------------
// Global site configuration.
// Official company name: "NUVOSID Technology" (no ® — the trademark is not registered yet).
// -------------------------------------------------------------
export const site = {
  name: "NUVOSID Technology",
  shortName: "NUVOSID",
  tagline: "THINK SUCCESS. THINK GROWTH. THINK NUVOSID.",
  description:
    "NUVOSID Technology is a software development and digital marketing company in Udaipur, Rajasthan — building websites, e-commerce stores and custom web applications, and managing social media marketing for growing businesses.",
  // Public URL of the live site (used for SEO metadata + sitemap). Override with
  // NEXT_PUBLIC_SITE_URL at build time if it ever moves — see deploy/README.md.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tech.nuvosid.com").replace(/\/+$/, ""),
  contact: {
    email: "nuvosid.tech@gmail.com",
    phones: ["+91 88244 70143", "+91 96362 12273"],
    location: "421–425 S.M. Lodha Complex, Near Court Circle, Udaipur\u00a0–\u00a0313001, Rajasthan, India",
    city: "Udaipur, Rajasthan, India",
  },
  // Official company profiles only — none are live yet, so nothing is shown.
  // Add entries like { label: "Instagram", icon: "instagram", href: "https://instagram.com/..." }
  // (icons available: linkedin, instagram, x, github).
  social: [],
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
      { label: "Software Development", href: "/services/software-development" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
      { label: "Complete Branding", href: "/services/social-media-marketing#branding" },
      { label: "All Services", href: "/services" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
