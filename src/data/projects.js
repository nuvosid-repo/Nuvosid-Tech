// Real projects built by NUVOSID Technology. Only add live, approved work here —
// no concept or placeholder projects. Images: src/data/images.js → workImages.
import { workImages } from "./images";

export const projects = [
  {
    id: "nuvosid-academy",
    index: "01",
    category: "Education Platform",
    type: "Live Project",
    title: "Nuvosid Academy of Design",
    description:
      "Website and student platform for Nuvosid Academy of Design — design programmes in UI/UX, fashion, interior and graphic design, with workshops, placement support and online enrolment.",
    image: workImages.academyHome,
    tone: "accent",
    highlights: [
      "Programme and course listings by discipline",
      "Workshops and masterclasses with event details",
      "Online enrolment, student login and student portal",
      "Admin panel to manage the academy's content",
    ],
    specs: [
      { label: "Status", value: "Live" },
      { label: "Website", value: "academy.nuvosid.com" },
    ],
    url: "https://academy.nuvosid.com",
  },
  {
    id: "nuvosid-website",
    index: "02",
    category: "Corporate Website",
    type: "Live Project",
    title: "Nuvosid — Architecture, Engineering & Construction",
    description:
      "Corporate website for Nuvosid, a turnkey construction and engineering company — presenting its construction, consultancy and academy services, company story and project portfolio.",
    image: workImages.nuvosidHome,
    tone: "accent",
    highlights: [
      "Service sections for Construction, Consultancy and Academy",
      "Company profile and project showcase",
      "Responsive design for desktop and mobile",
    ],
    specs: [
      { label: "Status", value: "Live" },
      { label: "Website", value: "nuvosid.com" },
    ],
    url: "https://nuvosid.com",
  },
  {
    id: "nuvosid-technology",
    index: "03",
    category: "Company Website",
    type: "Live Project",
    title: "NUVOSID Technology",
    description:
      "Our own company website — an interactive, multi-page site presenting our services, team and work, with a working enquiry form.",
    image: workImages.techHome,
    tone: "lime",
    highlights: [
      "Interactive 3D hero built with Three.js",
      "Contact and newsletter forms with email delivery",
      "Deployed on AWS with HTTPS",
    ],
    stack: ["Next.js", "React", "GSAP", "Three.js", "AWS"],
    specs: [
      { label: "Status", value: "Live" },
      { label: "Website", value: "tech.nuvosid.com" },
    ],
    url: "https://tech.nuvosid.com",
  },
];
