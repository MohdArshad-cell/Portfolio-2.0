import CodeControls from "@/components/CodeControls";
import ArticleList from "@/components/ArticleList";
import { getLogData, getSortedLogsData } from "@/lib/markdown";
import Link from "next/link";
import { getProject, projectUrl } from "@/data/projects";

export async function generateStaticParams() {
  const logs = getSortedLogsData();
  return logs.map((log) => ({
    slug: log.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const logData = await getLogData(slug);
  return {
    title: `${logData.title} | Logs | Mohd Arshad`,
    description: logData.description, alternates: { canonical: "/logs/" + slug },
  };
}
export default async function LogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const logData = await getLogData(slug);

  const project = logData.projectId && getProject(logData.projectId);
  const related = getSortedLogsData().filter(p => p.slug !== slug && p.tags.some(t => logData.tags.includes(t))).slice(0,2);
  return <article className="reader">
    <Link href="/logs">← All posts</Link><h1>{logData.title}</h1><p className="meta">{logData.date} · {logData.minutes} min read {logData.updatedAt && " · Updated " + logData.updatedAt}</p>
    <CodeControls key={slug} /><div className="article-body" dangerouslySetInnerHTML={{ __html: logData.contentHtml ?? "" }} />
    {project && <Link className="text-link" href={projectUrl(project)}>Explore {project.title} →</Link>}
    {related.length > 0 && <><h2>Related writing</h2><ArticleList posts={related} /></>}
  </article>;
}
