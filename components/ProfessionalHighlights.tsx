import { publicActivity } from "@/lib/github";
import { BriefcaseBusiness, FolderCode, Award, Mic, Github, GraduationCap } from "lucide-react";
import { credentials, education, profile } from "@/data/profile";
import { publishedProjects } from "@/data/projects";

export default async function ProfessionalHighlights() {
  const activity = await publicActivity();
  const now = new Date();
  const years = now.getUTCFullYear() - 2025 - Number(now.getUTCMonth() < 2);
  const stats = [
    [BriefcaseBusiness, years + "+ yr", "Experience", "#experience"],
    [FolderCode, publishedProjects.length, "Selected projects", "#projects"],
    [Award, credentials.filter(c => c.title.startsWith("Oracle")).length, "Oracle certifications", "#credentials"],
    [Mic, 1, "Conference talk", "#research"],
    [Github, activity.total, activity.fresh ? "Public repositories" : "Repos (snapshot)", profile.github],
    [GraduationCap, education.grade, "B.Tech CGPA", "#achievements"],
  ] as const;
  return <section id="highlights" aria-label="Professional highlights" className="highlights">
    {stats.map(([Icon, value, label, href]) => <a key={label} href={href}>
      <span><Icon size={19} />{value}</span>{label}
    </a>)}
  </section>;
}
