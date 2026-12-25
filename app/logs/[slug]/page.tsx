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
  return <article className="reader">
    <Link href="/logs">← All posts</Link><h1>{logData.title}</h1><time>{logData.date}</time>
    <div dangerouslySetInnerHTML={{ __html: logData.contentHtml ?? "" }} />
    {project && <Link className="text-link" href={projectUrl(project)}>Explore {project.title} →</Link>}
  </article>;
}
