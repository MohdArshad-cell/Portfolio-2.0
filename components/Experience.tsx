import { experience } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return <section className="block-section" id="experience">
    <SectionTitle index="01" label="Career" title="Professional experience" />
    {[...new Set(experience.map(job => job.company))].map(company =>
      <div className="employer" key={company}>
        <div><h3>{company}</h3><span className="meta">Remote</span></div>
        <div>{experience.filter(job => job.company === company).map(job =>
          <article key={job.role} id={"role-" + experience.indexOf(job)} className="position">
            <div className="between"><h4>{job.role}</h4><span className="meta">{job.dates}</span></div>
            <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
          </article>)}</div>
      </div>)}
  </section>;
}
