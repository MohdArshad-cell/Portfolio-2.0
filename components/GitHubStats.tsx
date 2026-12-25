import { Github } from "lucide-react";
import { profile } from "@/data/profile";
import { publishedProjects } from "@/data/projects";
import { publicActivity } from "@/lib/github";
import SectionTitle from "./SectionTitle";

export default async function GitHubStats() {
  const { total, fresh, repositories } = await publicActivity();
  return <section className="block-section" id="github">
    <SectionTitle index="09" label="GitHub" title="Public repositories" />
    <div className="between">
      <p>{total} public repositories{fresh ? "" : " (last known count)"}</p>
      <a className="btn" href={profile.github}><Github />View GitHub</a>
    </div>
    {repositories.length > 0 && <>
      <h4 className="subhead">Recent pushes</h4>
      {repositories.map(repo => <div className="skills" key={repo.name}>
        <span className="meta">{repo.pushed}</span>
        <a href={profile.github + "/" + encodeURIComponent(repo.name)}>{repo.name} ↗</a>
      </div>)}
    </>}
    <details><summary>Selected repositories</summary>
      <div className="actions">{publishedProjects.map(p => <a key={p.id} href={p.github}>{p.title} ↗</a>)}</div>
    </details>
  </section>;
}
