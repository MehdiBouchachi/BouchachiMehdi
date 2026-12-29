import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work/', '/services/', '/about/', '/recognition/', '/contact/'];
  return [...pages, ...projects.map((project) => `/work/${project.slug}/`)].map((path) => ({ url: SITE_URL + path }));
}
