import { Github } from "lucide-react";
import { profile } from "@/data/profile";
import { publicActivity } from "@/lib/github";

export default async function GitHubStats() {
  const { total, fresh, repositories } = await publicActivity();
  return <div id="github" className="activity">
    <a className="text-link" href={profile.github}><Github size={18}/> {total} public repos{fresh ? "" : " (snapshot)"} ↗</a>
    {repositories.length > 0 && <details>
      <summary>Recent GitHub activity</summary>
      {repositories.map(repo => <div key={repo.name}>
        <span className="meta">{repo.pushed}</span>{" "}
        <a href={profile.github + "/" + encodeURIComponent(repo.name)}>{repo.name} ↗</a>
      </div>)}
    </details>}
  </div>;
}
