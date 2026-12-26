"use client";
import { useState } from "react";

const jobs = [
  ["Backend engineer", "Build REST APIs and tune PostgreSQL queries.", "Built a FastAPI endpoint for searching notes stored in PostgreSQL.", "Confirm the endpoint and database. The source gives no evidence of query tuning."],
  ["Frontend engineer", "Build React interfaces and verify accessibility.", "Built a React search form and added a keyboard shortcut to focus it.", "Verify the shortcut. One keyboard feature cannot establish accessibility compliance."],
];
export default function CareerCatalyst() {
  const [job, choose] = useState(0);
  const [accepted, accept] = useState(false);
  const [,requirements,revision,review] = jobs[job];
  return <>
    <p>This fictional résumé uses two saved revisions. No personal data or live model is involved.</p>
    <div className="filters">{jobs.map(([title],i) => <button key={title} aria-pressed={job === i} onClick={() => {choose(i); accept(false);}}>{title}</button>)}</div>
    <p>Role requirements · {requirements}</p>
    <div className="experiments">
      <div className="bench"><strong>Original</strong><p>Made a notes app with a FastAPI search endpoint, PostgreSQL storage and a React search form with a focus shortcut.</p></div>
      <div className="bench"><strong>Suggested revision</strong><p>{revision}</p></div>
    </div>
    <p>Human review · {review}</p>
    <button className="btn" aria-pressed={accepted} onClick={() => accept(!accepted)}>{accepted ? "Undo selection" : "Select for review"}</button>
    <p role="status">{accepted ? "Draft bullet · " + revision : "The original remains in the draft."}</p>
  </>;
}
