import type { ReactNode } from 'react';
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

export function StatusLine({ project }: { project: Project }) {
  return (
    <p className="status" data-live={project.status === 'Live' || undefined}>
      <strong>{project.status}</strong>
      <span>{project.statusNote}</span>
    </p>
  );
}
