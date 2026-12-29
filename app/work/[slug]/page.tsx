import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Closing from '@/components/Closing';
import JsonLd from '@/components/JsonLd';
import { Action, Shot } from '@/components/ui';
import Blocks from '@/components/work/Blocks';
import { findProject, projects } from '@/content/projects';
import { pageMetadata, person } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return pageMetadata({ title: `${project.title}: ${project.kind}`, description: project.summary, path: `/work/${project.slug}/`, type: 'article' });
}

export default async function CaseStudy({ params }: Params) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const related = project.related.map(findProject).filter((item) => item !== undefined);
  const url = `${SITE_URL}/work/${project.slug}/`;

  return (
    <article className="case">
      <JsonLd data={{ '@graph': [
        { '@type': 'CreativeWork', '@id': `${url}#work`, url, name: project.title, description: project.summary, creativeWorkStatus: project.status, keywords: project.stack.join(', '), creator: { '@id': person['@id'], '@type': 'Person', name: person.name }, ...(project.cover ? { image: SITE_URL + project.cover.src } : {}) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Work', item: `${SITE_URL}/work/` }, { '@type': 'ListItem', position: 2, name: project.title, item: url }] },
      ] }} />

      <header className="wrap case-head">
        <p className="crumb"><Link href="/work/">Work</Link></p>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        {project.links.length > 0 && (
          <div className="actions">{project.links.map((link, index) => <Action key={link.href} href={link.href} kind={index === 0 ? 'solid' : 'line'}>{link.label}</Action>)}</div>
        )}
      </header>

      {project.cover && <div className="wrap case-cover"><Shot picture={project.cover} sizes="(min-width: 1320px) 1210px, 92vw" priority /></div>}

      <dl className="wrap case-facts">
        <div><dt>Status</dt><dd>{project.status}<span>{project.statusNote}</span></dd></div>
        <div><dt>My role</dt><dd>{project.role}</dd></div>
        <div><dt>Period</dt><dd>{project.period}</dd></div>
        {project.organisation && <div><dt>For</dt><dd>{project.organisation}</dd></div>}
        <div className="case-facts-wide"><dt>Responsibilities</dt><dd><ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
        <div className="case-facts-wide"><dt>Technologies</dt><dd>{project.stack.join(', ')}</dd></div>
      </dl>

      <div className="wrap case-body">
        <nav className="contents" aria-label="On this page">
          <ul>{project.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul>
        </nav>
        <div className="case-sections">
          {project.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}
        </div>
      </div>

      <aside className="wrap related" aria-labelledby="related-title">
        <h2 id="related-title">Related projects</h2>
        <ul>
          {related.map((item) => (
            <li key={item.slug}><Link href={`/work/${item.slug}/`}><strong>{item.title}</strong><span>{item.summary}</span></Link></li>
          ))}
        </ul>
      </aside>
      <Closing title="Working on something similar?" text="Describe the problem in your own words. A few sentences are enough to start." />
    </article>
  );
}
