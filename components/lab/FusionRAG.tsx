"use client";
import { useState } from "react";
import { corpus, examples, rank } from "@/lib/simulations/fusionrag";

export default function FusionRAG() {
  const [index, select] = useState(0);
  const example = examples[index];
  const rows = rank(example);
  const top = rows[0].id;
  return <>
    <div className="bench">
      <label>Sample question<select value={index} onChange={e => select(+e.target.value)}>
        {examples.map(({question},i) => <option value={i} key={question}>{question}</option>)}
      </select></label>
      <p>{example.question}</p>
      <button className="btn" onClick={() => select(0)}>Reset</button>
    </div>
    <p>BM25 rewards matching words. Vector search compares meaning. Both rankings are precomputed for this sample. Reciprocal Rank Fusion adds 1 / (60 + rank) from each list. Higher totals win, with BM25 breaking ties.</p>
    <div className="table-scroll" tabIndex={0}>
      <table><caption>Same query across three passages · 1 ranks first</caption>
        <thead><tr><th>Passage</th><th>BM25</th><th>Vector</th><th>Hybrid</th><th>Score</th></tr></thead>
        <tbody>{rows.map((r,i) => <tr key={r.id}>
          <th scope="row">{r.id} · {corpus[r.id]}</th><td>{r.bm25}</td><td>{r.semantic}</td><td>{i+1}</td><td>{r.score.toFixed(6)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <div aria-live="polite">
      <h2>{example.answer ? "Source " + top : "Insufficient evidence"}</h2>
      <blockquote>{corpus[top]}</blockquote>
      <p>{example.answer ?? "Even the highest-ranked passage gives no default. None of the three passages supports a number."}</p>
    </div>
  </>;
}
