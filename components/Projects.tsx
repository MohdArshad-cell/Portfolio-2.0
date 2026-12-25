import { caseStudies, projectUrl } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import GitHubStats from "./GitHubStats";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#05060a] relative overflow-hidden">
      {/* Background Decal: Section ID */}
      <div className="absolute right-10 top-20 text-[150px] font-black text-white/[0.02] select-none pointer-events-none uppercase">
        Systems
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-baseline gap-6 mb-20">
          <div className="flex flex-col">
            <span className="text-[#00f3ff] font-mono text-sm tracking-[0.5em] mb-2 uppercase">04_Deployment_Archives</span>
            <h2 className="text-5xl md:text-6xl font-black font-sans uppercase tracking-tight text-white">
              System_<span className="text-[#00f3ff]">Architecture</span>
            </h2>
          </div>
          <div className="h-px bg-gradient-to-r from-[#00f3ff]/50 to-transparent flex-grow hidden md:block mt-8"></div>
        </div>

        <GitHubStats />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {caseStudies.map((p, i) => (
            <ProjectCard key={p.id} project={{ ...p, link: projectUrl(p) }} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
