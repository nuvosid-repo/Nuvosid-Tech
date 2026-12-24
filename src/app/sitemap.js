import { site } from "@/data/site";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/services/software-development",
  "/services/social-media-marketing",
  "/our-work",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return ROUTES.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path ? 0.7 : 1 }));
}
