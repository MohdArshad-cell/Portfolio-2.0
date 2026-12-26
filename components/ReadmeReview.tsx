"use client";
import { useState } from "react";

const files = [
  ["api.py", "Check which handler accepts the request and whether it delegates persistence to store.py."],
  ["store.py", "Confirm the SQLite connection and where the database file lives in deployment."],
  ["requirements.txt", "A manifest identifies dependencies. It cannot prove that a request reaches a particular database."],
];
const before = "A notes app.";
const after = ["HTTP requests enter api.py.", "store.py persists notes in SQLite."];
export default function ReadmeReview() {
  const [file, select] = useState(0);
  const [revision, show] = useState("Diff");
  return <div id="review">
    <details open>
      <summary>notes/</summary>
      <div className="filters">{files.map(([name],i) => <button key={name} aria-pressed={file === i} onClick={() => select(i)}>{name}</button>)}</div>
    </details>
    <div className="stages" aria-label="Proposed request path">
      <span>HTTP</span> → <button data-current={file === 0} onClick={() => select(0)}>api.py</button> →
      <button data-current={file === 1} onClick={() => select(1)}>store.py</button> → <span>SQLite</span>
    </div>
    <p aria-live="polite">{files[file][1]}</p>
    <div className="filters" aria-label="README revision" role="group">{["Original","Diff","Proposed"].map(view =>
      <button key={view} aria-pressed={revision === view} onClick={() => show(view)}>{view}</button>)}</div>
    <pre aria-live="polite"><code>{revision === "Original" ? before : revision === "Proposed" ? after.join("\n") :
      ["- " + before, ...after.map(line => "+ " + line)].join("\n")}</code></pre>
  </div>;
}
