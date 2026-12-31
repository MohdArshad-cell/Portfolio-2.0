"use client";
import { useEffect, useState } from "react";
import { ArrowRight, BrainCircuit, Check, FileText, FileCheck2, LockKeyhole, RefreshCw, UserRound } from "lucide-react";

const examples: Record<string, [string, string, string, string]> = {
  careercatalyst: ["Tailor a sample résumé", "Extracting skills", "Matching the job description", "Sample draft ready"],
  flashtix: ["Race two buyers", "A and B read the last seat", "A holds the ticket lock", "A booked · B rejected"],
  sentinelledger: ["Transfer 25 units", "Checking payment P7", "Debit 25 · credit 25", "Posted once · total 140"],
  fusionrag: ["Find nearest vectors", "Embedding the query", "Ranking nearby passages", "Three neighbors located"],
  eventpulse: ["Retry webhook", "0s · 503, schedule retry", "3s · 503, retry at 8s", "8s · Delivered on attempt 3"],
  gateflow: ["Send six requests", "Bucket starts with two tokens", "Six requests arrive together", "Two accepted · four limited"],
  streamflow: ["Resume consumer", "Reading the next partition batch", "Saving N42, N43, N44", "Three events persisted"],
  "readme-pro": ["Generate sample README", "Inspecting api.py", "Tracing writes in store.py", "Preview generated"],
};

function Illustration({ id, ran }: {id: string; ran: boolean}) {
  if (id === "careercatalyst") return <span className="pipeline">
    <FileText/><i/><BrainCircuit/><i/>{ran ? <FileCheck2/> : <FileText/>}
  </span>;
  if (id === "flashtix") return <span className="race">
    <span><UserRound/>A</span>
    <span>{Array.from({length:21},(_,i) => <i key={i}>{i===10 && (ran ? <LockKeyhole/> : "1")}</i>)}</span>
    <span><UserRound/>B</span>
  </span>;
  if (id === "fusionrag") return <svg viewBox="0 0 400 96" fill="currentColor" className="vectors">
    {Array.from({length:72}, (_,i) => <circle key={i} r={2+i%3} cx={(i%2 ? 250 : 24)+(i*97)%126} cy={9+(i*i*13+i*7)%80} opacity=".32"/>)}
    <circle className="radius" cx="204" cy="48" r={ran ? 36 : 11} fill="none" stroke="currentColor" strokeDasharray="3 4"/>
    {[[180,31],[228,49],[195,75]].map(([x,y]) => <g key={x}>
      {ran && <path d={`M204 48L${x} ${y}`} stroke="currentColor"/>}<circle cx={x} cy={y} r="5"/>
    </g>)}
    <path d="M204 40l8 8-8 8-8-8z" fill="white"/>
  </svg>;
  if (id === "sentinelledger") return <span className="transfer">
    <span>A <b>{ran ? 75 : 100}</b></span><span>25<ArrowRight/></span><span>B <b>{ran ? 65 : 40}</b></span>
  </span>;
  if (id === "eventpulse") return <span className="pipeline">
    <span>503</span><i/><span>{ran ? "503" : "3s"}</span><i/><span>{ran ? "204" : "8s"}</span>
  </span>;
  if (id === "gateflow") return <span className="quota">
    {[1,2,3,4,5,6].map(n => <span key={n}>{ran ? n<=2 ? "200" : "429" : n}</span>)}
  </span>;
  if (id === "streamflow") return <span className="stream">
    Kafka <span>{[1,2,3].map(n => <i key={n}/>)}</span> Store
  </span>;
  return <span className="doc-preview"><code>{ran ? "# Notes" : "api.py"}<br/>{ran ? "+ HTTP → SQLite" : "store.py"}</code></span>;
}

export default function ProjectPreview({ id, title }: {id: string; title: string}) {
  const [step, change] = useState(0);
  useEffect(() => {
    if (step !== 1 && step !== 2) return;
    const timer = setTimeout(() => change(step + 1), 900);
    return () => clearTimeout(timer);
  }, [step]);
  function toggle() {
    change(step ? 0 : matchMedia("(prefers-reduced-motion: reduce)").matches ? 3 : 1);
  }
  const ran = step === 3;
  const example = examples[id];
  if (!example) return null;
  return <button className="mini-demo" data-ran={ran} data-step={step} onClick={toggle}
    aria-label={title + " example · " + (step ? example[step] + " · Reset" : "Demo · " + example[0])}>
    <span className="mini-visual" aria-hidden="true"><Illustration id={id} ran={ran}/></span>
    <span aria-live="polite">{step ? <>{ran && <Check size={15}/>}{example[step]} <RefreshCw size={13}/></> :
      <>Demo · {example[0]} <ArrowRight size={15}/></>}</span>
  </button>;
}
