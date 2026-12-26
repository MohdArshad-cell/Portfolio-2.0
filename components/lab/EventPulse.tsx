"use client";
import { useState } from "react";

const schedule = [0,3,8,30];
export default function EventPulse() {
  const [online, connect] = useState(false);
  const [log, record] = useState<string[]>([]);
  const [done, deliver] = useState(false);
  const i = log.length;
  const parked = i >= schedule.length;
  const state = done || i < 2 ? "Closed" : i === 3 ? "Half-open" : "Open";
  function advance() {
    const time = schedule[i] ?? 60 * (i - 3);
    const skipped = i === 2;
    const result = skipped ? "Cooldown · skipped without contacting A" :
      online ? "204 · delivery acknowledged, breaker closed" :
      i === 0 ? "503 · retry in 3 seconds" : i === 1 ? "Timeout · breaker opened after two failures" :
      "503 · probe failed, E17 parked for replay";
    record([...log, time + "s · " + (parked ? "Replay · " : "") + result]);
    if (!skipped && online) deliver(true);
  }
  return <>
    <p>Send E17 to two subscribers. B returns 204 immediately. A has a separate retry budget. Backoff schedules checks at 3 and 8 seconds. An open breaker blocks calls until the 30-second probe.</p>
    <div className="bench">
      <span className="eyebrow">Endpoint A · {online ? "Online" : "Offline"}</span>
      <p role="status">Breaker · {state} / E17 · {done ? "Delivered" : parked ? "Parked" : "Pending"}</p>
      <div className="actions">
        <button className="btn" disabled={done} onClick={() => connect(!online)}>{online ? "Take offline" : "Restore endpoint"}</button>
        <button className="btn primary" disabled={done} onClick={advance}>{parked ? "Replay E17" : "Advance to " + schedule[i] + "s"}</button>
        <button className="btn" onClick={() => {record([]); deliver(false); connect(false);}}>Reset</button>
      </div>
    </div>
    <ol>{log.map(line => <li key={line}>{line}</li>)}</ol>
    <p>{done ? "A acknowledged E17. Reusing its ID lets the receiver deduplicate a previous attempt." : parked ? "Automatic attempts have stopped. Restore A and replay E17 with its original ID." : "Keep A offline through the probe to see how replay works."}</p>
  </>;
}
