"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { categories, compare, maxLength, maxRequirements } from "@/lib/compare";

const sample = [
  "Build REST APIs with Java and Spring Boot",
  "Work with PostgreSQL and Kafka",
  "Three years of production experience with Python",
  "Deploy services with Docker and Kubernetes",
  "Manage AWS infrastructure with Terraform",
].join("\n");

export default function Comparison() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState<ReturnType<typeof compare>>(null);
  const [error, setError] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function update(value: string) {
    setText(value);
    setRows(null);
    setError("");
  }
  useEffect(() => {
    const clear = () => update("");
    window.addEventListener("pagehide", clear);
    return () => window.removeEventListener("pagehide", clear);
  }, []);
  useEffect(() => {
    if (rows) heading.current?.focus();
  }, [rows]);

  return <>
    <div className="bench">
      <div className="between">
        <label htmlFor="requirements"><strong>Role requirements</strong></label>
        {!text && <button className="text-link" onClick={() => {update(sample); input.current?.focus();}}>Try an example</button>}
      </div>
      <p id="guidance">Paste up to {maxRequirements} requirements, ideally one per line.</p>
      <textarea id="requirements" rows={7} ref={input} value={text} aria-describedby="guidance privacy"
        spellCheck={false} autoComplete="off" placeholder="Build REST APIs with Java and Spring Boot…"
        onChange={e => update(e.target.value)} />
      <div className="between">
        <span className="meta">{text.length.toLocaleString("en-US")} / 6,000 characters</span>
        <button className="text-link" disabled={!text} onClick={() => {update(""); input.current?.focus();}}>Clear</button>
      </div>
      <p id="privacy"><LockKeyhole size={16} aria-hidden="true" /> Only your browser processes this text when you select Compare. Nothing is sent to an AI model or saved in chat history.</p>
      {error && <p role="alert">{error}</p>}
      <button className="btn primary" disabled={!text.trim()} onClick={() => {
        const results = compare(text);
        if (!results) {
          setError(text.length > maxLength ? "Shorten the description to 6,000 characters." :
            "Enter between 1 and 50 requirements. Bullets, sentences and semicolons separate entries.");
          input.current?.focus();
        }
        setRows(results);
      }}>Compare requirements</button>
    </div>
    {rows && <section aria-labelledby="comparison-title">
      <h2 id="comparison-title" ref={heading} tabIndex={-1}>Evidence for {rows.length} {rows.length === 1 ? "requirement" : "requirements"}</h2>
      <p>This checks recognized terms against published project and role descriptions. Review each link for scope. Unrecognized terms, seniority and years of experience need a human check. Missing evidence means the portfolio comparison could not verify a requirement.</p>
      {categories.map(category => {
        const group = rows.filter(row => row.category === category);
        return <section key={category} className="evidence">
          <div className="between"><h3>{category}</h3><span className="meta">{group.length}</span></div>
          {group.length === 0 && <p>No requirements in this group.</p>}
          {group.map(row => <article key={row.line}>
            <h4>{row.line}</h4>
            {row.matches.map(({name,source}) => <div key={name}>
              <strong>{name}</strong> · <Link href={source.href}>{source.label} ↗</Link>
            </div>)}
            {!!row.missing.length && <p>Unverified · {row.missing.join(", ")}</p>}
            {!row.matches.length && !row.missing.length && <p>No recognized skill or project. Review this requirement manually.</p>}
            {row.qualified ? <p>Confirm the requested level, duration or scope separately.</p> :
              row.matches.length > 0 && row.review && <p>Check the remaining wording manually · {row.review}</p>}
          </article>)}
        </section>;
      })}
    </section>}
  </>;
}
