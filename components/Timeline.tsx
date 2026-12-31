import { education, experience, research } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Timeline() {
  return <section className="block-section" id="achievements">
    <SectionTitle index="08" label="Education" title="Education & milestones" />
    <div className="paper">
      <div>
        <span className="eyebrow">{education.period} · CGPA {education.grade}</span>
        <h3>Bachelor of Technology in Information Technology</h3>
        <p>{education.school}<br/>{education.university}<br/>Lucknow, Uttar Pradesh, India</p>
        <details><summary>Relevant coursework</summary>
          <p>Data Structures and Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, Database Management Systems, Software Engineering, Cloud Computing and Big Data Analytics.</p>
        </details>
      </div>
      <ol>{[
        ["March 2025", experience[1].role + " at HireEase", "#experience"],
        ["April 2026", `Authored and presented ${research.name} at ADG 2026`, "#research"],
        ["May 2026", "Promoted to Software Engineer at HireEase", "#experience"],
      ].map(([date, title, link]) => <li key={date} className="position"><span className="meta">{date}</span>
        <h4><a href={link}>{title}</a></h4></li>)}</ol>
    </div>
  </section>;
}
