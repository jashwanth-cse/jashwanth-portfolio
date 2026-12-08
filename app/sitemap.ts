import type { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/mdx';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://jashh.me/', changeFrequency: 'monthly', priority: 1 },
    ...getAllProjects().map(project => ({
      url: `https://jashh.me/projects/${project.slug}`,
      ...(project.meta.date ? { lastModified: new Date(project.meta.date) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
