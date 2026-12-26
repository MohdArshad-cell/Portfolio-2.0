import Link from "next/link";
import { getSortedLogsData } from "@/lib/markdown";
import ArticleList from "./ArticleList";
import SectionTitle from "./SectionTitle";

export default function LatestLogs() {
  const posts = getSortedLogsData().slice(0, 3);
  if (!posts.length) return null;
  return <section id="writing" className="block-section">
    <SectionTitle index="07" label="Writing" title="Engineering articles" />
    <ArticleList posts={posts} />
    <div className="dev-only"><ArticleList posts={getSortedLogsData().slice(3)} /></div>
    <Link className="text-link" href="/logs">All engineering posts →</Link>
  </section>;
}
