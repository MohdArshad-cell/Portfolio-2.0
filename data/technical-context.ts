import { profile, experience, education, research, credentials } from "./profile";
import { publishedProjects, projectUrl, projectTags } from "./projects";

// Explicit public fields only. Never copy a whole profile, prompt or project record.
export const professionalContext = JSON.stringify({
  name: profile.name, role: profile.role, location: profile.location,
  focus: profile.intro, email: profile.email, github: profile.github,
  linkedin: profile.linkedin, resume: profile.resume,
  employment: experience.map(({ company, role, dates, points }) => ({ company, role, dates, points })),
  education: [education.degree, education.school, education.period, education.grade],
  credentials: credentials.map(({ title }) => title),
  research: { name: research.name, title: research.title, author: research.author,
    presenter: research.author, conference: research.conference, summary: research.summary },
  projects: publishedProjects.map(project => ({
    name: project.title, aliases: project.aliases, description: project.desc,
    contribution: project.content, technologies: projectTags(project),
    source: project.github, link: projectUrl(project), demo: project.demo,
    evidence: project.metrics?.map(({ value, unit, scope, statistic, conditions, date, evidenceUrl }) =>
      ({ value, unit, scope, statistic, conditions, date, evidenceUrl })),
  })),
});
