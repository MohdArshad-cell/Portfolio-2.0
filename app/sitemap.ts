import { labs } from "@/data/labs";
import { caseStudies } from "@/data/projects";
import { siteOrigin } from "@/data/site";
import { MetadataRoute } from 'next';
import { getSortedLogsData } from '@/lib/markdown';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteOrigin;

  const logs = getSortedLogsData().map((log) => ({
    url: `${baseUrl}/logs/${log.slug}`,
    lastModified: new Date(log.updatedAt ?? log.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projects = caseStudies.map(({ id }) => ({
    url: `${baseUrl}/project/${id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${baseUrl}/logs`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    { url: baseUrl + "/compare" },
    { url: baseUrl + "/research/geosentinel" },
    { url: baseUrl + "/lab" },
    { url: baseUrl + "/benchmarks" },
    { url: baseUrl + "/decisions" },
    ...labs.map(l => ({ url: baseUrl + "/lab/" + l.id })),
    ...projects,
    ...logs,
  ];
}
