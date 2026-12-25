import { additionalProjects, featuredProjects } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [flagship, ...featured] = featuredProjects;
  return <section className="block-section" id="projects">
    <SectionTitle index="02" label="Portfolio" title="Selected projects" />
    {flagship && <ProjectCard project={flagship} />}
    <div className="cards">{featured.map(p => <ProjectCard project={p} key={p.id}/>)}</div>
    <h3 className="subhead">Additional engineering projects</h3>
    <div className="additional">{additionalProjects.map(p => <ProjectCard project={p} key={p.id}/>)}</div>
  </section>;
}
