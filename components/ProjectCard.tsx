import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github, Layers, Search, Ticket } from "lucide-react";
import { projectUrl, type Project } from "@/data/projects";

export default function ProjectCard({ project: p }: { project: Project }) {
  const flag = p.id === "careercatalyst";
  const Icon = p.id === "fusionrag" ? Search : p.id === "flashtix" ? Ticket : Layers;
  return <article className={flag ? "project flagship" : "project"}>
    <div className="project-copy">
      <div className="between">
        <span className="eyebrow">0{p.rank} / {p.kind}</span>
        {!flag && p.rank <= 4 && <Icon size={22} className="accent" />}
      </div>
      <h3><Link href={projectUrl(p)}>{p.title}</Link></h3>
      <p>{p.desc}</p>
      <div className="dev-only">
        <p>{p.content}</p>
        <Link className="text-link" href={projectUrl(p) + "#architecture"}>View architecture →</Link>
        {p.labId && <Link className="text-link" href={"/lab/" + p.labId}>Try simulation →</Link>}
      </div>
      <ul className="tags">{p.tech.slice(0, flag ? 5 : 3).map(t => <li key={t}>{t}</li>)}</ul>
      <div className="actions">
        {p.demo && <a href={p.demo} className="btn primary">Live demo <ArrowUpRight /></a>}
        {p.caseStudyReady && <Link className="text-link" href={projectUrl(p)}>Read case study <ArrowUpRight /></Link>}
        <a className="text-link" href={p.github} aria-label={p.title + " on GitHub"}><Github />GitHub</a>
      </div>
    </div>
    {flag && <a href={p.demo} className="preview">
      <Image src="/asset/career-catalyst.jpg" width={1440} height={970} sizes="(max-width: 800px) 90vw, 550px" alt="Open the Career Catalyst live application" />
    </a>}
  </article>;
}
