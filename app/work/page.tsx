import type { Metadata } from 'next';
import Closing from '@/components/Closing';
import WorkIndex from '@/components/work/WorkIndex';
import { projects } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Work',
  description: 'Case studies by Mehdi Bouchachi: a live e-commerce platform, an organisation management system, a 3D CTF platform, IoT farm control and more.',
  path: '/work/',
});

export default function WorkPage() {
  const cards = projects.map(({ slug, title, kind, summary, categories, status, statusNote, stack, cover, diagram, mat }) => ({
    slug, title, kind, summary, categories, status, statusNote, stack, cover, mat, diagram: cover ? undefined : diagram,
  }));
  return (
    <>
      <div className="wrap page-head split">
        <h1>Work</h1>
        <p className="statement">Commercial platforms, systems in progress, university work and prototypes. The status on each project is its real one.</p>
      </div>
      <div className="wrap"><WorkIndex projects={cards} /></div>
      <Closing title="Have a system in mind?" text="Tell me what it should do and what stands in the way. I will reply with questions, and an honest view of what it takes." />
    </>
  );
}
