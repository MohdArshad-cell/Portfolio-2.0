import { notFound } from "next/navigation";
import ProjectClient from "@/components/ProjectClient";
import { getProject, caseStudies } from "@/data/projects";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ id }));
}

async function resolveProject({ params }: Props) {
  const project = getProject((await params).id);
  if (!project?.caseStudyReady) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const project = await resolveProject(props);
  return { title: `${project.title} | Mohd Arshad`, description: project.desc, alternates: { canonical: "/project/" + project.id } };
}

export default async function ProjectDetails(props: Props) {
  const project = await resolveProject(props);
  return <ProjectClient project={project} />;
}
