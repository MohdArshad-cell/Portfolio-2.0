"use client";
import { useState } from "react";

const failures = ["No failure", "Before posting", "Wallet update", "Lost acknowledgement"];
export default function SentinelLedger() {
  const [failure, choose] = useState(2);
  const [resolved, resolve] = useState(false);
  const posted = failure !== 1;
  const updated = posted && (failure !== 2 || resolved);
  const pending = posted && failure !== 0 && !resolved;
  return <>
    <p>Transfer 25 units from A to B under payment ID P7. The journal is authoritative. The wallet displays a separate copy of each balance.</p>
    <div className="bench">
      <label>Failure point<select value={failure} onChange={e => { choose(+e.target.value); resolve(false); }}>
        {failures.map((name,i) => <option value={i} key={name}>{name}</option>)}
      </select></label>
      <p>{posted ? "P7 posted once · A −25 · B +25" : "P7 rejected before either entry was written."}</p>
      <div className="actions">
        <button className="btn primary" disabled={!pending} onClick={() => resolve(true)}>Reconcile P7</button>
        <button className="btn" onClick={() => {choose(2); resolve(false);}}>Reset</button>
      </div>
    </div>
    <div className="table-scroll" tabIndex={0}><table><caption>Balances in sample units</caption>
      <thead><tr><th>Record</th><th>A</th><th>B</th><th>Total</th></tr></thead>
      <tbody>{[["Opening",false],["Ledger",posted],["Wallet",updated]].map(([name,done]) =>
        <tr key={String(name)}><th scope="row">{name}</th><td>{done ? 75 : 100}</td><td>{done ? 65 : 40}</td><td>140</td></tr>)}</tbody>
    </table></div>
    <p role="status">{pending ? (updated ? "The wallet applied P7 but its acknowledgement was lost. Check P7 before retrying." : "The wallet is stale. Rebuild it from the posted entries.") :
      resolved ? (failure === 3 ? "P7 already exists in the wallet. Acknowledge it without applying another debit." : "Applied the missing wallet update using P7. The journal is unchanged.") :
      posted ? "Both records agree. The transfer is complete." : "There is no posting to recover. Both balances remain unchanged."}</p>
  </>;
}
