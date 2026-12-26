import Link from "next/link";
import { getSortedLogsData } from "@/lib/markdown";
import MoreArticles from "./MoreArticles";
import ArticleList from "./ArticleList";
import SectionTitle from "./SectionTitle";

export default function LatestLogs() {
  const posts = getSortedLogsData();
  if (!posts.length) return null;
  return <section id="writing" className="block-section">
    <SectionTitle index="07" label="Writing" title="Engineering articles" />
    <ArticleList posts={posts.slice(0,3)} />
    {posts.length > 3 && <MoreArticles count={posts.length - 3}>
      <ArticleList posts={posts.slice(3)} />
    </MoreArticles>}
    <Link className="text-link" href="/logs">All engineering posts →</Link>
  </section>;
}
