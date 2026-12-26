"use client";
import { useState } from "react";

export default function StreamFlow() {
  const [paused, pause] = useState(true);
  const [sent, send] = useState(42);
  const [saved, save] = useState(41);
  const [cached, cache] = useState(true);
  const [read, report] = useState("");
  function persist(id: number) { save(id); cache(true); }
  const recent = Array.from({length: Math.min(saved - 40,3)}, (_,i) => "N" + (saved-i)).join(", ");
  return <>
    <p>N41 is visible. N42 has reached Kafka. This model uses valid events in a single partition and refreshes the recent list after each write.</p>
    <div className="bench">
      <span className="eyebrow">Consumer · {paused ? "Paused" : "Running"}</span>
      <div role="status">
        <p>Kafka through N{sent} → {sent-saved} pending → MongoDB through N{saved}</p>
        <p>Recent cache · {cached ? recent : "Empty"}</p>
      </div>
      <div className="actions">
        <button className="btn primary" onClick={() => { if (paused) persist(sent); pause(!paused); }}>{paused ? "Resume" : "Pause"}</button>
        <button className="btn" onClick={() => {send(sent+1); if (!paused) persist(sent+1);}}>Send N{sent+1}</button>
        <button className="btn" disabled={!cached} onClick={() => cache(false)}>Evict cache</button>
        <button className="btn" onClick={() => {report((cached ? "Cache hit" : "Cache miss · loaded from MongoDB") + " · " + recent); cache(true);}}>Read recent</button>
        <button className="btn" onClick={() => {pause(true); send(42); persist(41); report("");}}>Reset</button>
      </div>
      <p aria-live="polite">Last read · {read || "No read yet"}</p>
    </div>
    <p>Read while paused, then resume and read again. Eviction changes the read path. It cannot make a queued event visible before persistence.</p>
  </>;
}
