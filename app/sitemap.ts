import { caseStudies } from "@/data/projects";
import { siteOrigin } from "@/data/site";
import { MetadataRoute } from 'next';
import { getSortedLogsData } from '@/lib/markdown';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteOrigin;

  const logs = getSortedLogsData().map((log) => ({
    url: `${baseUrl}/logs/${log.slug}`,
    lastModified: new Date(log.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projects = caseStudies.map(({ id }) => ({
    url: `${baseUrl}/project/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${baseUrl}/logs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...projects,
    ...logs,
  ];
}
