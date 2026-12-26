import { experience } from "@/data/profile";
import { caseStudies, projectUrl } from "@/data/projects";

export const categories = ["Demonstrated experience", "Partial evidence", "Missing evidence"] as const;
export const maxLength = 6000;
export const maxRequirements = 50;

type Source = { label: string; href: string; skills: string[] };
const sources: Source[] = [
  ...experience.map((role, i) => ({
    label: role.company + " · " + role.role,
    href: "/#role-" + i,
    skills: role.points,
  })),
  ...caseStudies.map(p => ({
    label: p.title, href: projectUrl(p), skills: [...p.tech, p.title, ...p.aliases, p.desc, p.content],
  })),
];

// Keep aliases in the requirement separate from evidence in the portfolio.
const aliases: Record<string, string[]> = {
  PostgreSQL: ["Postgres"], "Spring Boot": ["SpringBoot"], React: ["React.js", "ReactJS"],
  "Next.js": ["NextJS"], JavaScript: ["JS"], "GitHub Actions": ["Github Actions"],
  Kafka: ["Apache Kafka"], RAG: ["retrieval augmented generation"],
  "REST": ["RESTful", "REST APIs", "REST API"], "Webhooks": ["webhook"],
  "Rate limiting": ["rate limits", "rate limiter", "request limits"],
  "Leadership": ["team lead", "leading a team"],
  "Generative AI": ["generative artificial intelligence", "GenAI"],
  "Hybrid search": ["hybrid retrieval"],
  "Optimistic locking": ["optimistic concurrency"],
  "CI": ["continuous integration"],
  "Node.js": ["NodeJS"],
  "Kubernetes": ["K8s"],
  "Microservices": ["microservice"],
};
const evidencePhrases: Record<string, string[]> = {
  Leadership: ["led five remote developers"],
  "Generative AI": ["Gemini"],
  "Hybrid search": ["keyword and semantic similarity"],
  "Distributed systems": ["across services", "across Spring Boot instances"],
  CI: ["GitHub Actions"],
  SQL: ["PostgreSQL"],
  "Unit testing": ["JUnit","Pytest"],
  "Event driven architecture": ["Kafka carries events"],
  "Concurrency": ["concurrent requests", "competing bookings"],
};
const vocabulary = new Set([
  ...Object.keys(evidencePhrases),
  ...caseStudies.flatMap(p => [...p.tech, p.title, ...p.aliases]),
  ...Object.keys(aliases), "HTML", "CSS", "JavaScript", "Git", "Accessibility", "Caching",
  "AWS", "Azure", "GCP", "Terraform", "Go", "Rust", "C++", "C#",
  "Node.js", "Angular", "Vue", "MySQL", "GraphQL", "RabbitMQ", "Elasticsearch", "Spark",
  "Jenkins", "Linux", "Microservices", "gRPC", "Ruby", "Django", "Kotlin", "Swift",
  "Machine learning", "PyTorch", "TensorFlow", "LLM", "NLP", "Airflow", "Scala",
]);

function normalize(text: string) {
  return " " + text.toLowerCase().replace(/\.(?=\w)/g, "").replace(/c\+\+/g,"cpp")
    .replace(/[^a-z0-9#]+/g, " ").trim() + " ";
}

const catalog = [...vocabulary].map(name => {
  const names = [name, ...(aliases[name] ?? [])].map(normalize);
  const matches = (value: string) => names.some(term => value.includes(term));
  const terms = [...names, ...(evidencePhrases[name] ?? []).map(normalize)];
  const evidence = sources.filter(s => s.skills.some(skill => terms.some(term => normalize(skill).includes(term))));
  return { name, names, matches, evidence };
});

export function compare(text: string) {
  if (text.length > maxLength) return null;
  const lines = [...new Set(text.split(/[\n;•]+|[.!?]\s+/)
    .map(line => line.replace(/^\s*[-*–—]+\s*/, "").trim()).filter(Boolean))];
  if (!lines.length || lines.length > maxRequirements) return null;

  return lines.map(line => {
    const value = normalize(line);
    const found = catalog.filter(skill => skill.matches(value));
    const demonstrated = found.filter(skill => skill.evidence.length);
    const missing = found.filter(skill => !skill.evidence.length).map(skill => skill.name);
    const qualified = /\b(years?|yrs?|senior|expert|advanced|production|certified|certification|proficien\w*|minimum|scale|million|billion|enterprise|principal|staff)\b|\d/.test(line.toLowerCase());
    // Avoid treating an unrelated or unknown requirement as proven by a single keyword.
    let rest = value;
    for (const term of found.flatMap(skill => skill.names).sort((a,b) => b.length-a.length)) {
      rest = rest.replaceAll(term, " ");
    }
    const review = rest.replace(/\b(a|an|and|or|the|to|with|in|of|on|for|using|use|work|working|build|develop|experience|skills?|knowledge|required|preferred|familiarity|strong|hands|applications?|services?|apis?|must|have|ability|write|design|implement|maintain|support)\b/g,"").trim();
    const category = !demonstrated.length ? categories[2] :
      missing.length || qualified || review ? categories[1] : categories[0];
    return {
      line, category, missing, qualified, review,
      matches: demonstrated.map(({name,evidence}) => ({name, source: evidence[0]})),
    };
  });
}
