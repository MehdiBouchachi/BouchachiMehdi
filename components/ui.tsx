import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Picture, Project } from '@/content/types';

export function Action({ href, children, kind = 'solid', className = '' }: { href: string; children: ReactNode; kind?: 'solid' | 'line' | 'text'; className?: string }) {
  const classes = `action action-${kind} ${className}`.trim();
  if (href.startsWith('/')) return <Link className={classes} href={href}>{children}</Link>;
  const external = href.startsWith('http');
  return (
    <a className={classes} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}

export function Shot({ picture, sizes, priority = false, className = '' }: { picture: Picture; sizes: string; priority?: boolean; className?: string }) {
  return <Image className={`shot ${className}`.trim()} src={picture.src} width={picture.width} height={picture.height} alt={picture.alt} sizes={sizes} priority={priority} />;
}

/** The same frame for every project: its screen on its own colour, a photograph edge to edge, or its architecture. */
export function Frame({ project, sizes, priority = false, decorative = false }: { project: Pick<Project, 'cover' | 'diagram' | 'mat'>; sizes: string; priority?: boolean; decorative?: boolean }) {
  const { cover, diagram, mat } = project;
  if (cover) {
    return (
      <div className={mat === 'full' ? 'frame frame-full' : 'frame'} style={mat === 'full' ? undefined : { '--mat': mat } as CSSProperties}>
        <Image src={cover.src} width={cover.width} height={cover.height} alt={decorative ? '' : cover.alt} sizes={sizes} priority={priority} />
      </div>
    );
  }
  if (!diagram) return null;
  return (
    <div className="frame ink" style={{ '--mat': mat } as CSSProperties} {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': diagram.label })}>
      <ol className="frame-map" aria-hidden="true">
        {diagram.tiers.map((tier) => <li key={tier.name}>{tier.nodes.map((node) => <span key={node.name}>{node.name}</span>)}</li>)}
      </ol>
    </div>
  );
}

export function StatusLine({ project }: { project: Pick<Project, 'status' | 'statusNote'> }) {
  return (
    <p className="status" data-live={project.status === 'Live' || undefined}>
      <strong>{project.status}.</strong> {project.statusNote}
    </p>
  );
}
