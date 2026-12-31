"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Search, X } from "lucide-react";
import { labs } from "@/data/labs";
import { profile, research } from "@/data/profile";
import { publishedProjects, projectUrl } from "@/data/projects";
import { useControls } from "./ViewModeProvider";

export type PostLink = import("@/lib/assistant").Article;
type Result = { name: string; group: string; terms?: string; action: () => void };

export default function CommandPalette({ posts }: { posts: PostLink[] }) {
  const { show, switchMode, developer } = useControls();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const go = (url: string) => () => router.push(url);
  const entries: Result[] = [
    { name: "Ask AI", group: "Action", terms: "assistant terminal", action: () => show("assistant") },
    { name: "Open résumé", terms: "resume cv", group: "Action", action: () => {
      window.dispatchEvent(new Event("portfolio-resume"));
      location.assign(profile.resume);
    } },
    { name: developer ? "Recruiter view" : "Developer view", group: "Action", action: switchMode },
    { name: "Toggle theme", terms: "light dark", group: "Action", action: () => setTheme(theme === "dark" ? "light" : "dark") },
    ...labs.map(lab => ({ name: lab.title + " simulation", group: "Lab", action: go("/lab/" + lab.id) })),
    {name: "Compare a job description", group: "Action", terms: "requirements recruiter skill match", action: go("/compare")},
    {name: "Engineering decisions", group: "Page", action: go("/decisions")},
    {name: "Measured benchmarks", group: "Page", action: go("/benchmarks")},
    {name: "Architecture playground", group: "Lab", action: go("/#playground")},
    {name: research.name + " methodology", terms: "GeoSentinel", group: "Research", action: go("/research/geosentinel")},
    ...Object.entries({
      about: "About", highlights: "Highlights", experience: "Experience", projects: "Projects",
      lab: "System design lab", skills: "Technical expertise",
      research: research.name + " research", credentials: "Certifications", writing: "Engineering articles",
      achievements: "Education", github: "GitHub", contact: "Contact",
    }).map(([id, name]) => ({ name, group: "Section", terms: id, action: go("/#" + id) })),
    ...publishedProjects.map(p => ({
      name: p.title, group: "Case study", terms: [...p.aliases, ...p.tech, p.subtitle, p.desc].join(" "),
      action: go(projectUrl(p)),
    })),
    ...posts.map(p => ({ name: p.title, terms: p.tags.join(" "), group: "Article", action: go("/logs/" + p.slug) })),
  ];
  const matches = entries.filter(item => [item.name, item.group, item.terms].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  function choose(item: Result) {
    show(null);
    item.action();
  }
  useLayoutEffect(() => {
    const node = dialog.current!;
    const opener = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);

  return <dialog ref={dialog} className="assistant palette" aria-label="Find a page or action"
    onCancel={() => show(null)} onClick={e => { if (e.target === e.currentTarget) show(null); }}>
    <div className="actions">
      <Search size={19} />
      <input autoFocus role="combobox" aria-label="Search portfolio" aria-controls="commands"
        aria-expanded="true" aria-activedescendant={matches.length ? "option-" + selected : undefined}
        placeholder="Projects, skills, actions…" value={query}
        onChange={e => { setQuery(e.target.value); select(0); }}
        onKeyDown={e => {
          if (!matches.length) return;
          if (e.key === "Enter") {
            e.preventDefault();
            choose(matches[selected]);
          }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            select((selected + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
          }
        }} />
      <button className="icon" aria-label="Close search" onClick={() => show(null)}><X /></button>
    </div>
    <div id="commands" role="listbox" aria-label="Results">
      {matches.map((item, index) => <button key={item.group + item.name} id={"option-" + index}
        tabIndex={-1} role="option" aria-selected={selected === index} onClick={() => choose(item)}>
        {item.name}<small>{item.group}</small>
      </button>)}
    </div>
    {!matches.length && <p role="status">No results. Try “Kafka” or “résumé”.</p>}
  </dialog>;
}
