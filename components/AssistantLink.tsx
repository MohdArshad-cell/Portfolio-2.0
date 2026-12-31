import Image from "next/image";
import { getProject } from "@/data/projects";
import { studies } from "@/data/studies";

export default function AssistantLink({ link, close }: {
  link: {href: string; label: string}; close: () => void;
}) {
  const id = link.href.match(/^\/project\/([\w-]+)$/)?.[1];
  const project = id && getProject(id);
  if (!project) return <a href={link.href} onClick={close}>{link.label}</a>;
  const source = studies[project.id]?.sources?.[0];
  return <article className="answer-card">
    <a href={link.href} onClick={close}><strong>{project.title} ↗</strong></a>
    <p>{project.subtitle}</p>
    <div className="actions">
      <a href={link.href + "#architecture"} onClick={close}>Architecture ↗</a>
      {project.labId && <a href={"/lab/"+project.labId} onClick={close}>Try lab ↗</a>}
      <a href={project.github + (source ? "/blob/main/" + source[1] : "")} onClick={close}>{source?.[0] ?? "Source code"} ↗</a>
    </div>
    <details><summary>Preview diagram</summary>
      <Image src={"/asset/"+project.id+"-flow.png"} width={560} height={330} unoptimized
        alt={project.title+" architecture. "+project.content}/>
    </details>
  </article>;
}
