import { notFound } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { getProject } from "@/data/projects";

const directory = path.join(process.cwd(), "content/logs");

export interface LogData {
  slug: string;
  title: string;
  date: string;
  updatedAt?: string;
  description: string;
  tags: string[];
  projectId?: string;
  minutes: number;
}

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().startsWith(value);
}

export function getSortedLogsData(): LogData[] {
  if (!fs.existsSync(directory)) return [];
  const posts: LogData[] = [];
  for (const file of fs.readdirSync(directory)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(file)) continue;
    const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
    if (data.draft === true) continue;
    const { title, date, description, tags, projectId, updatedAt } = data;
    if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()
      || !validDate(date) || (updatedAt !== undefined && !validDate(updatedAt))
      || !Array.isArray(tags) || !tags.length || tags.some(t => typeof t !== "string" || !t.trim())
      || (data.draft !== undefined && typeof data.draft !== "boolean")
      || (projectId !== undefined && !getProject(projectId))) {
      throw new Error("Invalid article metadata in " + file);
    }
    posts.push({ slug: file.slice(0,-3), title, date, description, tags, projectId, updatedAt,
      minutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)) });
  }
  return posts.sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export async function getLogData(slug: string) {
  const post = getSortedLogsData().find(entry => entry.slug === slug);
  if (!post) notFound();
  const { content } = matter(fs.readFileSync(path.join(directory, slug + ".md"), "utf8"));
  const rendered = String(await remark().use(html, { sanitize: true }).process(content));
  const ids = new Set<string>();
  const contentHtml = rendered.replace(/<h([1-6])>(.*?)<\/h\1>/g, (_, level, text) => {
    const base = text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-");
    let id = base;
    for (let i = 2; ids.has(id); i++) id = base + "-" + i;
    ids.add(id);
    const tag = "h" + Math.max(2, Number(level));
    return `<${tag} id="${id}"><a href="#${id}">${text}</a></${tag}>`;
  });
  return { ...post, contentHtml };
}
