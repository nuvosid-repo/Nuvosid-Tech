import { site } from "@/data/site";
import { services } from "@/data/services";

const ROUTES = [
  "",
  "/about",
  "/services",
  ...services.map((s) => `/services/${s.id}`),
  "/our-work",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return ROUTES.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path ? 0.7 : 1 }));
}
