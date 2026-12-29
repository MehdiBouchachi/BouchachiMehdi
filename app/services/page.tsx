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
      <div className="wrap page-head">
        <h1>Services</h1>
        <p className="lead">You know the problem better than anyone. My job is to understand it, propose the smallest system that solves it, and put that system into use.</p>
        <nav aria-label="Services on this page">
          <ul className="jump">{services.map((service) => <li key={service.id}><a href={`#${service.id}`}>{service.title}</a></li>)}</ul>
        </nav>
      </div>

      <div className="services">
        {services.map((service) => (
          <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`}>
            <div className="wrap service">
              <div className="service-pitch">
                <h2 id={`${service.id}-title`}>{service.title}</h2>
                <p className="service-problem">{service.problem}</p>
                <p>{service.outcome}</p>
                <Action href={`/contact/?type=${service.inquiry}`} kind="line">Discuss this</Action>
              </div>
              <div className="service-detail">
                <p className="service-for"><strong>For</strong> {service.audience}</p>
                <div className="service-lists">
                  <div><h3>What I can build</h3><ul>{service.build.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><h3>What you receive</h3><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </div>
                <p><strong>How it starts.</strong> {service.start}</p>
                <p className="service-proof">
                  <strong>Shown in</strong>{' '}
                  {service.projects.map((slug, index) => {
                    const project = findProject(slug);
                    return project && <span key={slug}>{index > 0 && ', '}<Link href={`/work/${slug}/`}>{project.title}</Link></span>;
                  })}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="wrap terms" aria-labelledby="terms-title">
        <div>
          <h2 id="terms-title">How we work together</h2>
          <ol>
            <li><strong>First conversation.</strong> You describe the situation. I ask questions, and tell you if I am not the right person.</li>
            <li><strong>Written proposal.</strong> Scope, stages, what is excluded, and a quotation for your project. There are no fixed packages.</li>
            <li><strong>Build in stages.</strong> You see working software along the way and can change course between stages.</li>
            <li><strong>Handover.</strong> Code, access and documentation are yours. Further maintenance is agreed separately.</li>
          </ol>
        </div>
        <div className="aside-note">
          <h2>{connectedSystems.title}</h2>
          <p>{connectedSystems.text}</p>
          <p><Link href={`/work/${connectedSystems.project}/`}>Read the AeroLab case study</Link></p>
        </div>
      </section>
      <Closing />
    </>
  );
}
