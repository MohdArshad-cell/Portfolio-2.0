import { publishedProjects, projectUrl } from "@/data/projects";
import { profile, research } from "@/data/profile";

export type Article = { slug: string; title: string; projectId?: string; tags: string[] };
export const actions = {
  resume: { label: "Open résumé", href: profile.resume },
  projects: { label: "View projects", href: "/#projects" },
  email: { label: "Email", href: "mailto:" + profile.email },
  linkedin: { label: "LinkedIn", href: profile.linkedin },
  experience: { label: "HireEase experience", href: "/#experience" },
  research: { label: research.name + " research", href: "/research/geosentinel" },
  lab: { label: "System design lab", href: "/lab" },
  blog: { label: "Engineering articles", href: "/logs" },
};

const topics: Record<string,string[]> = {
  careercatalyst: ["ai","resume","résumé","latex"], fusionrag: ["ai","retrieval","hybrid search"],
  gateflow: ["rate limiting","token bucket","sliding window"], eventpulse: ["webhook","backoff"],
  flashtix: ["ticket","booking","concurrency","locking"], streamflow: ["notification","consumer"],
  sentinelledger: ["ledger","saga","payment"], "readme-pro": ["readme","documentation"],
};

export function references<T extends Article>(question: string, articles: T[]) {
  const query = question.toLowerCase();
  const words = query.split(/[^a-z0-9é]+/);
  const projects = publishedProjects.map(p => {
    const named = [p.title,p.id,...p.aliases].some(t => query.includes(t.toLowerCase()));
    const matches = [...p.tech,...(topics[p.id] ?? [])].some(t =>
      t.includes(" ") ? query.includes(t.toLowerCase()) : words.some(w => w === t.toLowerCase() || w === t.toLowerCase()+"s"));
    return {p, score: named ? 3 : matches ? 2 : query.includes("backend") && p.kind === "Backend Service" ? 1 : 0};
  }).filter(r => r.score).sort((a,b) => b.score - a.score).slice(0,3).map(r => r.p);
  const posts = articles.filter(a => projects.some(p => p.id === a.projectId) ||
    words.some(w => w.length >= 5 && a.title.toLowerCase().includes(w) && !["about","which","projects","using","experience"].includes(w))).slice(0,3);
  const links = [
    ...(/research|paper|geosentin|conference/.test(query) ? [actions.research] : []),
    ...(/hireease|experience|intern/.test(query) ? [actions.experience] : []),
    ...projects.map(p => ({label:p.title,href:projectUrl(p)})),
    ...posts.map(a => ({label:a.title, href:"/logs/"+a.slug})),
  ];
  return {projects, posts, links: links.length ? links : [actions.projects, actions.blog]};
}
