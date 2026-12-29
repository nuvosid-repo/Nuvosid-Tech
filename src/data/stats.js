// Figures shown in the Hero. Derived from real data so they stay accurate:
// live projects (src/data/projects.js), services (src/data/services.js), core team (src/data/team.js).
import { projects } from "./projects";
import { services } from "./services";
import { team } from "./team";

export const heroStats = [
  { value: projects.length, label: "Live\nProjects", tone: "text" },
  { value: services.length, label: "Core\nServices", tone: "accent" },
  { value: team.length, label: "Core Team\nMembers", tone: "lime" },
];
