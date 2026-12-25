import { publishedProjects, projectUrl } from "@/data/projects";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return <section className="block-section" id="skills">
    <SectionTitle index="03" label="Skills" title="Technical expertise" />
    {["Java", "Python", "Kafka", "Redis", "PostgreSQL", "React"].map(tech =>
      <div key={tech} className="skills">
        <h4>{tech}</h4>
        <div className="actions">
          {publishedProjects.filter(p => p.tech.includes(tech)).map(p =>
            <a href={projectUrl(p)} key={p.id}>{p.title} ↗</a>)}
        </div>
      </div>)}
  </section>;
}
