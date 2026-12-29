import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/Closing';
import JsonLd from '@/components/JsonLd';
import { Action } from '@/components/ui';
import { findProject } from '@/content/projects';
import { connectedSystems, services } from '@/content/services';
import { pageMetadata, person } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Services: web applications, e-commerce, backend and deployment',
  description: 'Freelance software engineering for businesses: custom web applications, e-commerce development, backend and database work, software architecture and VPS deployment.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={{ '@graph': services.map((service) => ({ '@type': 'Service', name: service.title, description: service.outcome, provider: { '@id': person['@id'], '@type': 'Person', name: person.name } })) }} />
      <div className="wrap page-head split">
        <h1>Services</h1>
        <div>
          <p className="statement">You know the problem better than anyone. My job is to understand it, propose the smallest system that solves it, and put that system into use.</p>
          <nav className="jump" aria-label="Services on this page">
            <ul>{services.map((service) => <li key={service.id}><a href={`#${service.id}`}>{service.title}</a></li>)}</ul>
          </nav>
        </div>
      </div>

      {services.map((service) => (
        <section key={service.id} id={service.id} className="wrap" aria-labelledby={`${service.id}-title`}>
          <div className="sheet split">
            <div className="rail rail-follow">
              <h2 id={`${service.id}-title`} className="title">{service.title}</h2>
              <Action href={`/contact/?type=${service.inquiry}`} kind="line">Discuss this<span className="visually-hidden">: {service.title}</span></Action>
            </div>
            <div className="stack">
              <div className="service-pitch">
                <p className="lead">{service.problem}</p>
                <p className="lead quiet">{service.outcome}</p>
              </div>
              <div className="halves">
                <div><h3 className="list-title">What I can build</h3><ul>{service.build.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h3 className="list-title">What you receive</h3><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
              </div>
              <div className="thirds service-meta">
                <p><strong>Who it is for</strong> {service.audience}</p>
                <p><strong>How it starts</strong> {service.start}</p>
                <p>
                  <strong>Shown in</strong>{' '}
                  {service.projects.map((slug, index) => {
                    const project = findProject(slug);
                    return project && <span key={slug}>{index > 0 && ', '}<Link href={`/work/${slug}/`}>{project.title}</Link></span>;
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="wrap" aria-labelledby="terms-title">
        <div className="sheet split">
          <h2 id="terms-title">How we work together</h2>
          <dl className="rows">
            <div><dt>First conversation</dt><dd>You describe the situation. I ask questions, and tell you if I am not the right person.</dd></div>
            <div><dt>Written proposal</dt><dd>Scope, stages, what is excluded, and a quotation for your project. There are no fixed packages.</dd></div>
            <div><dt>Build in stages</dt><dd>You see working software along the way and can change course between stages.</dd></div>
            <div><dt>Handover</dt><dd>Code, access and documentation are yours. Further maintenance is agreed separately.</dd></div>
          </dl>
        </div>
      </section>
      <section className="wrap" aria-labelledby="connected-title">
        <div className="sheet split">
          <h2 id="connected-title" className="title">{connectedSystems.title}</h2>
          <div className="aside stack">
            <p className="lead">{connectedSystems.text}</p>
            <p><Link href={`/work/${connectedSystems.project}/`}>Read the AeroLab case study</Link></p>
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
