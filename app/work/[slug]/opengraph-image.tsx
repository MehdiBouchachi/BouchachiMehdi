import { findProject, projects } from '@/content/projects';
import { socialImage, socialImageSize } from '@/lib/social-image';

export const alt = 'Project case study by Mehdi Bouchachi';
export const size = socialImageSize;
export const contentType = 'image/png';
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = findProject((await params).slug);
  return socialImage(project?.title ?? 'Case study', project?.kind ?? '');
}
