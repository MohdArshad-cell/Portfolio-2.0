"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="reader">
    <h1>This page couldn’t load</h1>
    <div className="actions"><button className="btn" onClick={reset}>Try again</button><Link href="/">Return home</Link></div>
  </div>;
}
