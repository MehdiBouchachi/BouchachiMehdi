'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { CategoryId, Project } from '@/content/types';
import { categories } from '@/content/types';
import { Frame, StatusLine } from '@/components/ui';

export type WorkCard = Pick<Project, 'slug' | 'title' | 'kind' | 'summary' | 'categories' | 'status' | 'statusNote' | 'stack' | 'cover' | 'diagram' | 'mat'>;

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
          // Two flagship projects lead the full list. A filtered list only needs one wide row when its count is odd.
          const wide = index < (filter === 'all' ? 2 : visible.length % 2);
          return (
            <li key={project.slug} className={wide ? 'work-card work-wide split' : 'work-card'}>
              {!wide && <Frame project={project} sizes="(min-width: 700px) 600px, 92vw" decorative />}
              <div className="work-text">
                <h2 className="title"><Link href={`/work/${project.slug}/`}>{project.title}</Link></h2>
                <p>{project.kind}</p>
                <p className="quiet">{project.summary}</p>
                <StatusLine project={project} />
              </div>
              {wide && <Frame project={project} sizes="(min-width: 960px) 820px, 92vw" priority={index === 0} decorative />}
            </li>
          );
        })}
      </ul>
    </>
  );
}
