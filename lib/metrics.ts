import { caseStudies } from "@/data/projects";

export const visitEvents = new Map(caseStudies.map(p => ["/project/" + p.id, "study." + p.id]));
export const demoEvents = new Map(caseStudies.flatMap(p =>
  p.demo ? [[p.demo, "demo." + p.id] as const] : []));
export const allowedEvents = new Set([...visitEvents.values(), ...demoEvents.values(), "resume"]);
