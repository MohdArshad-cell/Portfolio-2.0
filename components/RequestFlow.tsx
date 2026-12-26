"use client";
import Link from "next/link";
import { useState } from "react";
import { useControls } from "./ViewModeProvider";

const nodes = [
  ["API", "FastAPI accepts a webhook and records its delivery state.", "eventpulse", "EventPulse"],
  ["Cache", "Redis serves recent notifications without another database read.", "streamflow", "StreamFlow"],
  ["Queue", "Kafka carries payment events between services.", "sentinelledger", "SentinelLedger"],
  ["Database", "A PostgreSQL version check rejects a stale ticket update.", "flashtix", "FlashTix"],
];

export default function RequestFlow() {
  const { developer, switchMode } = useControls();
  const [active, choose] = useState(0);
  const [, explanation, id, title] = nodes[active];
  return <>
    <div className="actions explore">
      <button className="text-link" onClick={switchMode}>
        {developer ? "Return to recruiter view" : "Explore engineering details"} →
      </button>
      <Link className="text-link" href="/compare">Compare a job description →</Link>
    </div>
    {developer && <div className="request-flow">
      <div className="filters" role="group" aria-label="Explore backend components">
        {nodes.map(([label], i) => <button key={label} aria-pressed={i === active} onClick={() => choose(i)}>{label}</button>)}
      </div>
      <p aria-live="polite">{explanation} <Link className="text-link" href={"/project/" + id}>{title} ↗</Link></p>
    </div>}
  </>;
}
