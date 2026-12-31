import Credentials from "./Credentials";
import Link from "next/link";
import { research } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Research() {
  return <section className="block-section" id="research">
    <SectionTitle index="06" label="Academic work" title="Research and certifications" />
    <div className="paper">
      <div>
        <p className="eyebrow">{research.name} · Conference paper</p>
        <h3>{research.title}</h3>
        <p><strong>{research.author}</strong> · Author and presenter</p>
      </div>
      <div>
        <h4>ADG 2026 conference presentation</h4>
        <p>Presented at {research.conference}.</p>
        <p>{research.summary}</p>
        <details>
          <summary>View research methodology</summary>
          <ol>
            <li>Extract narrative sentiment using transformer models and normalize signals across different scales.</li>
            <li>Use principal component analysis to combine related indicators into a smaller set of dimensions.</li>
            <li>Use time-series analysis and Granger causality tests to examine whether past observations help predict later changes. Predictive value alone cannot establish cause.</li>
            <li>Explore conflict scenarios with simulations and compare trajectories through interactive visualizations.</li>
          </ol>
        </details>
        <Link className="text-link" href="/research/geosentinel">Explore the historical example →</Link>
      </div>
    </div>
    <Credentials />
  </section>;
}
