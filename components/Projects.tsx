import Link from "next/link";
import { additionalProjects, featuredProjects, publishedProjects } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import GitHubStats from "./GitHubStats";

export default function Projects() {
  return <section className="block-section" id="projects">
    <div className="between section-head">
      <SectionTitle index="03" label="Selected work" title="Engineering projects" />
      <Link className="text-link" href="/benchmarks">Measured benchmarks ↗</Link>
    </div>
    <div className="cards">{featuredProjects.map(p => <ProjectCard project={p} key={p.id}/>)}</div>
    <details className="all-projects">
      <summary><span>Explore all {publishedProjects.length} projects</span><span>Show featured projects only</span></summary>
      <div className="cards">{additionalProjects.map(p => <ProjectCard project={p} key={p.id}/>)}</div>
    </details>
    <GitHubStats />
  </section>;
}
