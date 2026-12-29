'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { CategoryId, Project } from '@/content/types';
import { categories } from '@/content/types';
import { Shot } from '@/components/ui';
import SystemMap from '@/components/SystemMap';

export type WorkCard = Pick<Project, 'slug' | 'title' | 'kind' | 'summary' | 'categories' | 'status' | 'statusNote' | 'stack' | 'cover' | 'diagram' | 'tone'>;

/** Rows alternate in proportion so ten projects do not read as ten identical tiles. */
const spans = ['full', 'major', 'minor', 'minor', 'major', 'half', 'half', 'half', 'half', 'full'];

export default function WorkIndex({ projects }: { projects: WorkCard[] }) {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all');
  const visible = filter === 'all' ? projects : projects.filter((project) => project.categories.includes(filter));
  const options = [{ id: 'all' as const, label: 'All' }, ...categories];

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {options.map((option) => (
          <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setFilter(option.id)}>{option.label}</button>
        ))}
        <p role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <ul className="work-index">
        {visible.map((project, index) => {
          const span = filter === 'all' ? spans[index] ?? 'half' : visible.length % 2 === 1 && index === 0 ? 'full' : 'half';
          return (
            <li key={project.slug} className={`work-card span-${span}`}>
              <div className={`work-cover${project.cover ? '' : ' ink'}`}>
                {project.cover
                  ? <Shot picture={{ ...project.cover, alt: '' }} sizes={span === 'full' ? '(min-width: 900px) 800px, 92vw' : '(min-width: 900px) 700px, 92vw'} priority={index === 0} />
                  : project.diagram && <div aria-hidden="true"><SystemMap diagram={project.diagram} compact /></div>}
              </div>
              <div className="work-text">
                <h2><Link href={`/work/${project.slug}/`}>{project.title}</Link></h2>
                <p className="work-kind">{project.kind}</p>
                <p>{project.summary}</p>
                <p className="work-meta"><strong>{project.status}.</strong> {project.stack.slice(0, 4).join(', ')}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
