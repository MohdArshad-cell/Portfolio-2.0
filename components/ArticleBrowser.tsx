"use client";
import { useState } from "react";
import type { LogData } from "@/lib/markdown";
import ArticleList from "./ArticleList";

export default function ArticleBrowser({ posts }: { posts: LogData[] }) {
  const [filter, setFilter] = useState("");
  const tags = [...new Set(posts.flatMap(p => p.tags))];
  const results = posts.filter(p => !filter || p.tags.includes(filter));
  return <>
    <div className="filters" aria-label="Article topics" role="group">
      {["", ...tags].map(tag => <button key={tag} aria-pressed={tag === filter}
        onClick={() => setFilter(tag)}>{tag || "All posts"}</button>)}
    </div>
    {results.length ? <ArticleList posts={results}/> : <p>No posts available. <button onClick={() => setFilter("")}>Reset filters</button></p>}
  </>;
}
