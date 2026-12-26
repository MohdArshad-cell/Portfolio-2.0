"use client";
import { useState } from "react";
import { burst } from "@/lib/simulations/gateflow";

export default function GateFlow() {
  const [interval, change] = useState(0);
  const rows = burst(interval);
  const first = rows.find(r => r.bucket !== r.sliding);
  return <>
    <p>Servers A and B share one client quota. The bucket starts with two tokens and earns one per second. The sliding window admits at most two requests in the preceding two seconds, excluding the left boundary.</p>
    <div className="filters">{[0,100,600,1000].map(ms =>
      <button key={ms} aria-pressed={interval === ms} onClick={() => change(ms)}>{ms ? ms + " ms apart" : "Original burst"}</button>)}</div>
    <div className="table-scroll" tabIndex={0}>
      <table><caption>Six requests · balances after each decision</caption>
        <thead><tr>{["Time","Server","Token bucket","Tokens left","Sliding window","In window"].map(t => <th key={t}>{t}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r.time}>
          <th scope="row">{r.time} ms</th><td>{r.server}</td>
          <td>{r.bucket ? "Allow" : "Reject"}</td><td>{r.balance}</td>
          <td>{r.sliding ? "Allow" : "Reject"}</td><td>{r.count}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p role="status">{first ? `At ${first.time} ms the bucket has refilled enough for a request while both earlier arrivals still count in the window.` : "Both strategies agree for this spacing. Try the original burst to see a difference."}</p>
  </>;
}
