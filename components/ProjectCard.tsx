import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { projectUrl, type Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project: p }: { project: Project }) {
  return <article className="project" data-project={p.id}>
    <ProjectPreview id={p.id} title={p.title}/>
    <div className="project-copy">
      <div className="between">
        <span className="eyebrow">0{p.rank} / {p.kind}</span>
        <a href={p.github} aria-label={p.title + " on GitHub"}><Github size={20}/></a>
      </div>
      <h3><Link href={projectUrl(p)}>{p.title}</Link></h3>
      <p>{p.desc}</p>
      <div className="dev-only">
        <p>{p.content}</p>
        <Link className="text-link" href={projectUrl(p) + "#architecture"}>View architecture →</Link>
      </div>
      <ul className="tags">{(p.id === "careercatalyst" ? ["FastAPI","Gemini","PostgreSQL","React"] :
        p.id === "flashtix" ? ["Java","Spring Boot","Redis","PostgreSQL"] : p.tech.slice(0, 4)).map(t => <li key={t}>{t}</li>)}</ul>
      <div className="actions">
        <Link className="text-link" href={projectUrl(p)}>Case study <ArrowUpRight /></Link>
        {p.labId ? <Link className="text-link" href={"/lab/" + p.labId}>Try lab ↗</Link> :
          <Link className="text-link" href={projectUrl(p) + "#review"}>Review diff ↗</Link>}
        {p.demo && <a href={p.demo} className="text-link">Live demo ↗</a>}
      </div>
    </div>
  </article>;
}
