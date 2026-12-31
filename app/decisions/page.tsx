import Link from "next/link";
import { decisions } from "@/data/decisions";
import { getProject } from "@/data/projects";

export const metadata = {
  title: "Engineering decisions | Mohd Arshad",
  description: "Five design trade-offs from building StreamFlow, FlashTix, SentinelLedger and FusionRAG.",
  alternates: { canonical: "/decisions" },
};

export default function Decisions() {
  return <article className="reader decisions">
    <Link href="/#projects">← Projects</Link>
    <h1>Engineering decisions</h1>
    <p className="lead">Five choices I made, what they cost, and when I would take a different approach.</p>
    <ol>{decisions.map(d => <li key={d.id}><a href={"#" + d.id}>{d.title}</a></li>)}</ol>
    {decisions.map((d,i) => {
      const project = getProject(d.project)!;
      return <section id={d.id} key={d.id} className="decision">
        <p className="eyebrow">0{i+1} / {project.title}</p>
        <h2>{d.title}</h2>
        <p className="lead">{d.question}</p>
        <p>{d.choice}</p>
        <h3>Trade-off</h3><p>{d.cost}</p>
        <h3>When I’d switch</h3><p>{d.alternative}</p>
        <div className="actions">
          <Link href={"/project/" + project.id}>Case study ↗</Link>
          <Link href={"/lab/" + project.id}>Try simulation ↗</Link>
          <Link href={"/logs/" + d.article}>Read article ↗</Link>
        </div>
      </section>;
    })}
    <div className="foot"><Link href="/benchmarks">Measured benchmarks →</Link></div>
  </article>;
}
