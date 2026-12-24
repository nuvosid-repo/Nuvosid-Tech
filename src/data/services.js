// Services content — edit copy here; the UI reads this file.
// NUVOSID Technology has two business verticals:
//   A. Software Development  (custom quote for every project — no fixed prices on the site)
//   B. Social Media & Digital Marketing  (official monthly package)
// plus a Complete Branding service.

// ---------------------------------------------------------------------------
// A. Software Development — every service listed on /services/software-development
// ---------------------------------------------------------------------------
export const softwareServices = [
  {
    id: "business-website-development",
    title: "Business Website Development",
    icon: "globe",
    summary: "Fast, mobile-friendly websites that present your business clearly and make it easy for customers to reach you.",
    value: "A credible online presence that works around the clock and turns visitors into enquiries.",
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    icon: "cart",
    summary: "Online stores with product catalogues, secure checkout, payment-gateway integration and order management.",
    value: "Sell directly to customers online, through a store you own and can grow.",
  },
  {
    id: "reactjs-development",
    title: "React.js Development",
    icon: "react",
    summary: "Interactive, component-based user interfaces built with React.js.",
    value: "Smooth, app-like experiences that are easier to maintain and extend as your business grows.",
  },
  {
    id: "nextjs-development",
    title: "Next.js Development",
    icon: "nextjs",
    summary: "Search-friendly, high-performance websites and web applications built with Next.js.",
    value: "Faster pages and better search visibility, with your website and its features in one codebase.",
  },
  {
    id: "custom-web-applications",
    title: "Custom Web Applications",
    icon: "app",
    summary: "Web applications designed around your workflow — from booking and enquiry systems to internal tools.",
    value: "Software that fits how your business works, instead of changing your process to fit a generic tool.",
  },
  {
    id: "admin-dashboard-development",
    title: "Admin Dashboard Development",
    icon: "dashboard",
    summary: "Secure admin panels to manage content, users, orders and data from one place.",
    value: "Day-to-day control over your business data, without needing a developer for every change.",
  },
  {
    id: "student-portal-development",
    title: "Student Portal Development",
    icon: "cap",
    summary: "Portals for institutes and their students — registrations, course content, schedules and records.",
    value: "Less manual coordination for staff, and one convenient place for students to find what they need.",
  },
  {
    id: "business-management-systems",
    title: "Business Management Systems",
    icon: "briefcase",
    summary: "Systems for managing leads, clients, inventory, staff or billing, tailored to your operations.",
    value: "Replace spreadsheets and scattered tools with one organised system and clearer reporting.",
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    icon: "pen",
    summary: "A fresh design and clearer structure for an existing website that looks dated or no longer converts.",
    value: "A modern first impression and a simpler path for visitors to contact you or buy.",
  },
  {
    id: "website-modernization",
    title: "Website Modernization",
    icon: "refresh",
    summary: "Moving older websites to a modern technology stack while keeping your existing content.",
    value: "Better speed, security and ease of updating — and a website ready for new features.",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    icon: "wrench",
    summary: "Ongoing updates, backups, security patches, bug fixes and content changes.",
    value: "Your website stays secure, current and working, so you can focus on running your business.",
  },
  {
    id: "third-party-integrations",
    title: "Third-party Integrations",
    icon: "plug",
    summary: "Connecting your website or application with payment gateways, CRMs, email, messaging and other services.",
    value: "Information flows automatically between your tools — less manual work and fewer errors.",
  },
  {
    id: "cloud-services",
    title: "Cloud Services",
    icon: "cloud",
    summary: "Hosting, deployment, domain and SSL setup, and cloud infrastructure on platforms such as AWS.",
    value: "Reliable hosting that is set up properly and can grow with your traffic.",
  },
];

export const softwarePricingNote =
  "We don't publish fixed development prices. Every project is quoted individually, based on your requirements, the technology involved, complexity, functionality and timeline.";

// ---------------------------------------------------------------------------
// B. Social Media & Digital Marketing — official monthly package
// ---------------------------------------------------------------------------
export const marketingPackage = {
  id: "social-media-marketing",
  title: "Social Media & Digital Marketing Package",
  price: "₹50,000",
  period: "per month",
  priceNote: "Monthly service fee. Advertising budgets are separate (see below).",
  deliverables: [
    { icon: "image", title: "8 creative social media posts", text: "Custom-designed posts created for your brand every month." },
    { icon: "reel", title: "8 professional reels", text: "Short-form video content for Instagram and Facebook." },
    { icon: "target", title: "Performance marketing", text: "Paid campaigns planned around your business goals." },
    { icon: "instagram", title: "Instagram account management", text: "Posting, profile upkeep and day-to-day account handling." },
    { icon: "facebook", title: "Facebook page management", text: "Regular publishing and upkeep of your Facebook page." },
    { icon: "google", title: "Google Business Profile management", text: "Keeping your listing accurate, active and up to date." },
    { icon: "camera", title: "Professional camera shoot", text: "On-location shoot to create original content for your brand (Udaipur only)." },
    { icon: "compass", title: "Social media strategy", text: "A content and channel plan aligned with your audience and goals." },
    { icon: "megaphone", title: "Advertising campaign management", text: "Setting up, running and optimising your Meta and Google ad campaigns." },
    { icon: "chart", title: "Social media performance monitoring", text: "Tracking how your content and campaigns perform, and adjusting the plan." },
  ],
  conditions: [
    "Meta (Facebook & Instagram) and Google advertising budgets are not part of the service fee and are paid separately by the client.",
    "Professional camera shoots are currently available only within Udaipur.",
    "We do not guarantee followers, sales, leads or advertising results. Outcomes depend on many factors, including your market, offer and advertising budget.",
  ],
};

// ---------------------------------------------------------------------------
// Complete Branding — one-time fee, then the monthly marketing package
// ---------------------------------------------------------------------------
export const brandingService = {
  id: "branding",
  title: "Complete Branding",
  summary:
    "For businesses that are starting out or want a fresh identity: we build your brand first, then take it to market with our monthly digital marketing service.",
  scopeNote: "The final branding scope is agreed with each client based on their requirements.",
  steps: [
    { label: "Step 1", title: "Branding", price: "₹70,000", period: "one-time fee" },
    { label: "Step 2", title: "Digital marketing", price: "₹50,000", period: "per month, after branding" },
  ],
  feeNote:
    "The one-time branding fee and the recurring monthly marketing fee are charged separately. Advertising budgets are paid separately by the client.",
};

// ---------------------------------------------------------------------------
// The two verticals (Home + /services overview)
// ---------------------------------------------------------------------------
export const verticals = [
  {
    id: "software-development",
    tag: "Vertical A",
    title: "Software Development",
    icon: "code",
    summary:
      "Websites, online stores and custom web applications built with React.js and Next.js — designed around your business and supported after launch.",
    highlights: [
      "Business websites",
      "E-commerce stores",
      "Custom web applications",
      "Admin dashboards & portals",
      "Redesign & maintenance",
      "Cloud hosting",
    ],
    price: "Custom quote",
    priceNote: "Priced per project",
    href: "/services/software-development",
    cta: "Software services",
    tone: "accent",
  },
  {
    id: "social-media-marketing",
    tag: "Vertical B",
    title: "Social Media & Digital Marketing",
    icon: "megaphone",
    summary:
      "Content, campaigns and account management for Instagram, Facebook and Google — so your business stays visible and active online.",
    highlights: [
      "8 posts + 8 reels a month",
      "Instagram & Facebook management",
      "Google Business Profile",
      "Performance marketing",
      "Professional camera shoot",
      "Monthly performance monitoring",
    ],
    price: "₹50,000",
    priceNote: "per month · ad budget separate",
    href: "/services/social-media-marketing",
    cta: "Marketing package",
    tone: "lime",
  },
];

// ---------------------------------------------------------------------------
// Home page service explorer (tabs) — a grouped view of both verticals
// ---------------------------------------------------------------------------
export const homeServices = [
  {
    id: "business-websites",
    title: "Business Websites",
    icon: "globe",
    summary: softwareServices[0].summary,
    value: softwareServices[0].value,
    stack: ["Next.js", "React.js", "SEO-ready", "Mobile-first"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#business-website-development",
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    icon: "cart",
    summary: softwareServices[1].summary,
    value: softwareServices[1].value,
    stack: ["Product catalogue", "Secure checkout", "Payments", "Order management"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#ecommerce-development",
  },
  {
    id: "web-applications",
    title: "Custom Web Applications",
    icon: "app",
    summary:
      "Custom web applications, admin dashboards, student portals and business management systems — built around the way you work.",
    value: softwareServices[4].value,
    stack: ["React.js", "Next.js", "Admin panels", "Portals"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#custom-web-applications",
  },
  {
    id: "redesign",
    title: "Redesign & Modernization",
    icon: "refresh",
    summary: "A modern design and technology stack for websites that look dated, load slowly or are hard to update.",
    value: softwareServices[8].value,
    stack: ["Redesign", "Modern stack", "Content migration", "Speed"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#website-redesign",
  },
  {
    id: "maintenance",
    title: "Maintenance & Integrations",
    icon: "plug",
    summary:
      "Ongoing website maintenance, plus integrations with payment gateways, CRMs, email and other third-party services.",
    value: softwareServices[10].value,
    stack: ["Updates", "Backups", "Security", "APIs"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#website-maintenance",
  },
  {
    id: "cloud",
    title: "Cloud Services",
    icon: "cloud",
    summary: softwareServices[12].summary,
    value: softwareServices[12].value,
    stack: ["AWS", "Deployment", "Domains & SSL", "Monitoring"],
    meta: { label: "Pricing", value: "Custom quote" },
    href: "/services/software-development#cloud-services",
  },
  {
    id: "social-media",
    title: "Social Media & Digital Marketing",
    icon: "megaphone",
    summary:
      "8 posts and 8 reels a month, Instagram, Facebook and Google Business Profile management, performance marketing and a professional camera shoot.",
    value: "A consistent, professional presence on the platforms where your customers spend their time.",
    stack: ["Instagram", "Facebook", "Google Business", "Meta & Google Ads"],
    meta: { label: "Monthly package", value: "₹50,000 / month" },
    note: "Ad budgets paid separately",
    href: "/services/social-media-marketing",
  },
  {
    id: "branding",
    title: "Complete Branding",
    icon: "palette",
    summary: brandingService.summary,
    value: brandingService.scopeNote,
    stack: ["Brand identity", "Then monthly marketing"],
    meta: { label: "Branding fee", value: "₹70,000 one-time" },
    note: "Then ₹50,000 / month for marketing",
    href: "/services/social-media-marketing#branding",
  },
];

// Options for the contact form's "Service Required" field.
// `id` is used for /contact?service=<id> links.
export const serviceOptions = [
  { id: "website-development", label: "Website Development" },
  { id: "ecommerce-development", label: "E-commerce Development" },
  { id: "custom-software-development", label: "Custom Software Development" },
  { id: "website-redesign", label: "Website Redesign" },
  { id: "social-media-marketing", label: "Social Media Marketing" },
  { id: "complete-branding", label: "Complete Branding" },
  { id: "other", label: "Other" },
];
