import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Github, ExternalLink } from "lucide-react";
import { caseStudies, projectUrl, type Project } from "@/data/projects";
import { decisions } from "@/data/decisions";
import { measurements } from "@/lib/benchmarks";
import { studies } from "@/data/studies";
import { getSortedLogsData } from "@/lib/markdown";
import ReadmeReview from "./ReadmeReview";
import Mermaid from "./Mermaid";

const screens = [
  ["bullet-rewriter", "Editing a résumé bullet"],
  ["job-fit", "Comparing a sample résumé with job requirements"],
  ["resume-diff", "Reviewing revisions side by side"],
];

export default function ProjectClient({ project: p }: { project: Project }) {
  const study = studies[p.id];
  const topics = decisions.filter(d => d.project === p.id);
  const measured = ["fusionrag","eventpulse"].includes(p.id) ? measurements() : null;
  const next = caseStudies[caseStudies.findIndex(item => item.id === p.id) + 1];
  const articles = getSortedLogsData().filter(post => post.projectId === p.id);
  return <article className="reader">
    <Link className="text-link" href="/#projects"><ArrowLeft />All projects</Link>
    <p className="eyebrow">0{p.rank} / {p.kind}</p>
    <h1>{p.title}</h1><p className="lead">{p.subtitle}</p>
    <p>{p.desc}</p>
    <div className="actions">
      {p.demo && <a className="btn primary" href={p.demo}>Live demo <ExternalLink /></a>}
      {p.labId && <Link className="btn" href={"/lab/" + p.labId}>Try simulation</Link>}
      <a className="btn" href={p.github}><Github />GitHub</a>
    </div>
    {p.demo && <p className="meta">Public tools are available without signing in. Account features require login.</p>}
    <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
    {measured && <section className="trace measurement">
      <strong>Measured locally · Component test</strong>
      <p>{p.id === "fusionrag" ?
        `Rank fusion over loopback HTTP · p95 ${measured.fusion.p95} ms · p99 ${measured.fusion.p99.toFixed(3)} ms · ${measured.fusion.clients} clients. Excludes retrieval and generation.` :
        `Circuit recovery · median ${(measured.breaker.p50 / 1000).toFixed(3)} s across ${measured.breaker.n} trials with a one-second cooldown. Excludes webhook delivery.`}</p>
      <Link href={"/benchmarks#" + p.id}>Method, raw samples and runner ↗</Link>
    </section>}
    {study && <>
      <h2>The problem</h2><p>{study.problem}</p>
      <h2>My contribution</h2><p>{study.contribution}</p>
    </>}
    {p.id === "careercatalyst" && <div className="gallery">{screens.map(([file, caption]) =>
      <figure key={file}><a href={"/asset/" + file + ".jpg"}>
        <Image alt={caption} src={"/asset/" + file + ".jpg"} width={1360} height={1000} sizes="(max-width: 650px) 90vw, 300px"/>
      </a><figcaption>{caption}</figcaption></figure>)}</div>}
    <h2 id="architecture">System architecture</h2>
    <p>{p.content}</p>
    {p.mermaidCode && <Mermaid chart={p.mermaidCode} projectId={p.id} />}
    {study && <>
      <h2>Request flow</h2><ol>{study.flow.map(step => <li key={step}>{step}</li>)}</ol>
      {p.id === "gateflow" && <pre><code>{'@RateLimit\n@GetMapping("/limited")'}</code></pre>}
      <h2>Engineering decisions</h2>
      {topics.map(d => <p key={d.id}><Link href={"/decisions#" + d.id}>{d.title} ↗</Link></p>)}
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Engineering decisions">
        <table><thead><tr><th>Decision</th><th>Approach</th><th>Reason</th><th>Trade-off</th></tr></thead>
          <tbody>{study.decisions.map(row => <tr key={row[0]}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <section className="trace"><span className="eyebrow">Illustrative example</span><h3>{study.example}</h3>
        <ol>{study.trace.map(step => <li key={step}>{step}</li>)}</ol>
        {p.id === "readme-pro" && <ReadmeReview />}
      </section>
      <h2>Failure handling and limitations</h2><p>{study.failure}</p>
      {study.sources?.map(([label, file]) => <a className="text-link" key={file} href={p.github + "/blob/main/" + file}>{label}<ExternalLink /></a>)}
      {p.metrics?.map(m => <p key={m.scope + m.statistic}><a href={m.evidenceUrl}>{m.scope} · {m.statistic} {m.value} {m.unit} · {m.date} · {m.conditions}</a></p>)}
      <h2>What I learned</h2><p>{study.lesson}</p>
    </>}
    {articles.map(article => <Link key={article.slug} className="text-link" href={"/logs/" + article.slug}>{article.title} <ArrowRight /></Link>)}
    <div className="foot"><Link href="/#projects">All projects</Link>
      {next && <Link className="text-link" href={projectUrl(next)}>Next · {next.title} <ArrowRight /></Link>}
    </div>
  </article>;
}
