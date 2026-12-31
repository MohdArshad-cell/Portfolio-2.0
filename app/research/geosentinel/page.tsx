import Link from "next/link";
import { research } from "@/data/profile";
import VoteExplorer from "./VoteExplorer";

export const metadata = {title: research.name + " methodology | " + research.author, authors: [{name: research.author}], description: research.summary, alternates: {canonical: "/research/geosentinel"}};
export default function GeoSentinel() {
  return <article className="reader">
    <Link href="/#research">← Research</Link>
    <p className="eyebrow">Conference paper presented · ADG 2026</p>
    <h1>{research.name}</h1>
    <p className="lead">{research.title}</p>
    <p><strong>{research.author}</strong> · Author and presenter</p>
    <p>Presented at {research.conference}.</p>
    <p>{research.summary}</p>
    <h2>From narrative to time series</h2>
    <ol>
      <li>Estimate sentiment with transformer models. Group observations by date and normalize indicators with different units.</li>
      <li>Use principal component analysis to summarize related indicators. Inspect which variables contribute to each component.</li>
      <li>Compare past observations with later outcomes in a time series. Granger tests examine predictive information. They cannot establish a causal mechanism.</li>
      <li>Vary assumptions in a conflict simulation and compare the resulting trajectories.</li>
    </ol>
    <h2>How much does the denominator matter?</h2>
    <p>Three UN General Assembly votes on Ukraine, 2 March–12 October 2022, illustrate one data preparation decision. This independent teaching example uses public voting records. It does not reproduce the paper’s dataset or findings.</p>
    <VoteExplorer />
    <h2>Limits of the example</h2>
    <p>Each resolution asked a different question. Participation also changed. A higher share of yes votes cannot tell us whether geopolitical tension increased. Three irregular observations are insufficient for a predictive time-series analysis.</p>
    <Link href="/#research">Return to the portfolio →</Link>
  </article>;
}
