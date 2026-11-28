import type { MetadataRoute } from 'next';
import { site } from '@/content/portfolio';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === 'preview') return [];

  return [
    { url: site.url },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
  ];
}
