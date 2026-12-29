import type { Metadata } from 'next';
import { site, SITE_URL } from './site';

const sharedImage = { url: '/opengraph-image/', width: 1200, height: 630, alt: 'From architecture to production. Mehdi Bouchachi, Full-Stack Software Engineer' };

/** Title, description, canonical address and sharing data for one page. A route with its own opengraph-image file replaces the shared picture. `path` starts and ends with a slash. */
export function pageMetadata({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path, siteName: site.shortName, locale: 'en', images: [sharedImage] },
    twitter: { card: 'summary_large_image', title, description, images: [sharedImage] },
  };
}

export const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: site.name,
  alternateName: site.shortName,
  jobTitle: site.role,
  url: SITE_URL,
  email: `mailto:${site.email}`,
  image: `${SITE_URL}/media/photos/portrait-main.webp`,
  sameAs: [site.github],
  address: { '@type': 'PostalAddress', addressLocality: 'Blida', addressCountry: 'DZ' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Blida 1' },
  award: 'Second place, Huawei AI Hackathon 2026',
  knowsAbout: ['Software architecture', 'Web applications', 'E-commerce engineering', 'Backend engineering', 'Database design', 'Deployment and infrastructure'],
};
