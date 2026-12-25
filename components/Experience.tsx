import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#05060a] px-6 py-24 text-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-cyan-300 font-mono tracking-widest">03_DEPLOYMENT_HISTORY</p>
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-12">Experience</h2>
        {experience.map(job => (
          <article key={job.role} className="border-l border-cyan-400/40 pl-6 py-6">
            <h3 className="text-2xl font-bold">{job.role} · <span className="text-cyan-300">{job.company}</span></h3>
            <p className="mt-2 text-sm font-mono text-gray-400">{job.dates} · Remote</p>
            <ul className="mt-5 max-w-3xl list-disc pl-5 space-y-2 text-gray-300">
              {job.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
