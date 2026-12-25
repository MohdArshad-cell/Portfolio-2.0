import { getProject } from "@/data/projects";
import { shareImage } from "@/lib/share";
import { notFound } from "next/navigation";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const project = getProject((await params).id);
  if (!project?.caseStudyReady) notFound();
  return shareImage("Case study", project.title);
}
