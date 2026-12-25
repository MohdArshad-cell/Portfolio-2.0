import { research } from "@/data/profile";

export default function Research() {
  return (
    <section id="research" className="py-24 px-6 bg-[#05060a] text-white">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-emerald-400 tracking-widest">RESEARCH / ADG 2026</p>
        <h2 className="mt-4 text-5xl font-black">{research.name}</h2>
        <article className="mt-8 max-w-3xl border-l-2 border-emerald-400 pl-6 space-y-4 text-gray-300">
          <h3 className="text-2xl text-white">{research.title}</h3>
          <p>{research.authors}</p>
          <p>{research.summary}</p>
          <p className="text-emerald-300">{research.presentation}</p>
        </article>
      </div>
    </section>
  );
}
