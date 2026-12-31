"use client";
import { useEffect, useState } from "react";
import { trace } from "@/lib/simulations/flashtix";

export default function FlashTix() {
  const [seats, setSeats] = useState(1);
  const [buyers, setBuyers] = useState(2);
  const [atomic, setAtomic] = useState(false);
  const [step, setStep] = useState(0);
  const [running, play] = useState(false);
  const [compare, both] = useState(false);
  const [plain, textOnly] = useState(false);
  const events = trace(seats, buyers, atomic);
  const last = events.length - 1;
  const strategies = compare ? [false, true] : [atomic];
  useEffect(() => {
    if (!running || step === last) return;
    const timer = setTimeout(() => setStep(i => i + 1), 1400);
    return () => clearTimeout(timer);
  }, [running, step, last]);

  function configure(stock: number, requests: number, protectedMode = atomic) {
    setSeats(stock);
    setBuyers(requests);
    setAtomic(protectedMode);
    play(false);
    setStep(0);
    both(false);
  }

  return <>
    <div className="filters">
      <button onClick={() => configure(1,2)}>Concurrent requests</button>
      <button onClick={() => configure(10,3)}>Low demand</button>
      <button onClick={() => configure(0,4)}>Sold out</button>
    </div>
    <div className="bench">
      <div className="lab-fields">
        <label>Seats · {seats}<input type="range" min="0" max="100" value={seats} onChange={e => configure(+e.target.value,buyers)} /></label>
        <label>Buyers · {buyers}<input type="range" min="1" max="1000" value={buyers} onChange={e => configure(seats,+e.target.value)} /></label>
        <label>Reservation strategy<select value={atomic ? "atomic" : "unsafe"} onChange={e => configure(seats,buyers,e.target.value === "atomic")}>
          <option value="unsafe">Unprotected</option><option value="atomic">Atomic</option>
        </select></label>
      </div>
      <div className="actions">
        <button className="btn primary" onClick={() => {
          if (step === last) setStep(0);
          play(!running || step === last);
        }}>{running && step < last ? "Pause" : "Run"}</button>
        <button className="btn" disabled={step === last} onClick={() => { play(false); setStep(step+1); }}>Step</button>
        <button className="btn" onClick={() => { play(false); both(true); setStep(last); }}>Compare</button>
        <button className="btn" onClick={() => { configure(1,2,false); textOnly(false); }}>Reset</button>
        <label><input type="checkbox" checked={plain} onChange={e => textOnly(e.target.checked)}/> Text only</label>
      </div>
      {!plain && <div className="stages" aria-hidden="true">{events.map(({stage},i) =>
        <span key={stage} data-current={step === i}>{i ? "→ " : ""}{stage}</span>)}</div>}
      <p role="status">{compare ? strategies.map(safe => {
        const row = trace(seats, buyers, safe)[step];
        return <span className="strategy" key={String(safe)}>{safe ? "Atomic" : "Unprotected"} · {row.accepted} accepted, {row.rejected} rejected, {row.oversold} oversold</span>;
      }) : events[step].stage + " · " + events[step].detail}</p>
    </div>
    <div className="table-scroll" tabIndex={0}>
      <table><caption>Booking totals at this step</caption>
        <thead><tr>{["Strategy","Accepted","Rejected","Pending","Remaining","Oversold"].map(label => <th key={label}>{label}</th>)}</tr></thead>
        <tbody>{strategies.map(safe => {
          const row = trace(seats,buyers,safe)[step];
          return <tr key={String(safe)}><th scope="row">{safe ? "Atomic" : "Unprotected"}</th>
            <td>{row.accepted}</td><td>{row.rejected}</td><td>{row.pending}</td><td>{row.remaining}</td><td>{row.oversold}</td></tr>;
        })}</tbody>
      </table>
    </div>
    <h2>Event log</h2>
    {strategies.map(safe => <div key={String(safe)}>
      <strong>{safe ? "Atomic" : "Unprotected"}</strong>
      <ol>{trace(seats,buyers,safe).slice(0,step+1).map(e => <li key={e.stage}>{e.stage} · {e.detail}</li>)}</ol>
    </div>)}
    <p>Atomic reservations prevent two buyers from claiming the same seat. If the database write then fails, the system must release the hold or reconcile it with a durable booking before selling that seat again.</p>
  </>;
}
