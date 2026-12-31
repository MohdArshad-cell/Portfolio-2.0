"use client";
import { useState } from "react";
import Link from "next/link";
import { publishedProjects, projectUrl } from "@/data/projects";
import SectionTitle from "./SectionTitle";

const technologies = ["Java", "Python", "Kafka", "Redis", "PostgreSQL", "React", "Generative AI", "FastAPI", "Spring Boot"];

export default function Skills() {
  const [technology, setTechnology] = useState("");
  const [expanded, expand] = useState(false);
  const [search, setSearch] = useState("");
  const results = publishedProjects.filter(p => {
    const skills = [...p.tech];
    if (p.tech.includes("Gemini") || p.tech.includes("RAG")) skills.push("Generative AI");
    return (!technology || skills.includes(technology)) &&
      skills.some(t => t.toLowerCase().includes(search.trim().toLowerCase()));
  });
  function clear() { setTechnology(""); setSearch(""); expand(false); }
  return <section className="block-section" id="skills">
    <SectionTitle index="05" label="Skills" title="Technical expertise" />
    <div className="filters" role="group" aria-label="Filter by technology">
      <button aria-pressed={expanded && !technology && !search} onClick={() => {
        clear(); expand(!expanded || !!technology || !!search);
      }}>{expanded && !technology && !search ? "Hide projects" : "Show all"}</button>
      {technologies.map(tech => <button key={tech} aria-pressed={tech === technology}
        onClick={() => { expand(false); setSearch(""); setTechnology(technology === tech ? "" : tech); }}>{tech}</button>)}
    </div>
    <div className="between skill-search">
      <input aria-label="Search technologies" placeholder="Search all technologies…" value={search}
        onChange={e => { expand(false); setTechnology(""); setSearch(e.target.value); }}/>
      <span role="status" className="meta">{results.length} matching {results.length === 1 ? "project" : "projects"}</span>
    </div>
    {!results.length && <p>No matching technology. <button className="text-link" onClick={clear}>Show all</button></p>}
    {(expanded || technology || search.trim()) && <div className="skill-links">{results.map(p => <Link key={p.id} href={projectUrl(p)}>
      <strong>{p.title} ↗</strong>
      <span>{p.tech.filter(t => t.toLowerCase().includes((technology || search.trim()).toLowerCase())).slice(0,4).join(" · ") || "Generative AI"}</span>
    </Link>)}</div>}
  </section>;
}
