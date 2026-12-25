import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LogData } from "@/lib/markdown";
import { getProject, projectUrl } from "@/data/projects";

export default function ArticleList({ posts }: { posts: LogData[] }) {
  return <div className="post-list">
    {posts.map(post => {
      const project = post.projectId && getProject(post.projectId);
      return <article key={post.slug}>
        <div className="meta"><time>{post.date}</time> · {post.minutes} min read
          {project && <Link href={projectUrl(project)}>{project.title} ↗</Link>}
        </div>
        <div>
          <h3><Link href={"/logs/" + post.slug}>{post.title} <ArrowUpRight size={19}/></Link></h3>
          <p>{post.description}</p>
        </div>
      </article>;
    })}
  </div>;
}
