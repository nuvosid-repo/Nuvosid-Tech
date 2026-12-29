// -------------------------------------------------------------
// Global site configuration.
// Official NUVOSID Technology details.
// -------------------------------------------------------------
export const site = {
  name: "NUVOSID Technology",
  shortName: "Nuvosid",
  tagline: "THINK SUCCESS. THINK GROWTH. THINK NUVOSID.",
  description:
    "NUVOSID Technology is a software development and digital marketing company in Udaipur — building websites, e-commerce stores, web and mobile applications, and helping businesses grow on social media.",
  // Public URL of the live site (used for SEO metadata + sitemap). Override with
  // NEXT_PUBLIC_SITE_URL at build time if it ever moves — see deploy/README.md.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tech.nuvosid.com").replace(/\/+$/, ""),
  contact: {
    email: "nuvosid.tech@gmail.com",
    phones: ["+91 88244 70143", "+91 96362 12273"],
    location: "421–425 S.M. Lodha Complex, Near Court Circle, Udaipur\u00a0–\u00a0313001, Rajasthan, India",
  },
  // Official social profiles only. Add entries like
  // { label: "Instagram", icon: "instagram", href: "https://instagram.com/..." } — the footer
  // hides the social row while this list is empty.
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
      { label: "Website Development", href: "/services/website-development" },
      { label: "E-commerce", href: "/services/ecommerce-development" },
      { label: "Web Applications", href: "/services/web-application-development" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
