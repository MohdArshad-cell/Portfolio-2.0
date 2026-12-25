import Link from "next/link";
import { getSortedLogsData } from "@/lib/markdown";

export const metadata = {
  title: "Engineering writing | Mohd Arshad",
  description: "Notes on backend engineering and applied AI by Mohd Arshad.",
  alternates: { canonical: "/logs" },
};

export default function LogsIndex() {
  return <div className="reader">
    <Link href="/">← Home</Link>
    <h1>Engineering writing</h1>
    {getSortedLogsData().map(post => <article key={post.slug}>
      <h2><Link href={"/logs/" + post.slug}>{post.title}</Link></h2>
      <time className="meta">{post.date}</time><p>{post.description}</p>
    </article>)}
  </div>;
}
