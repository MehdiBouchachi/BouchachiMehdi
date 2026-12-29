import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Closing from '@/components/Closing';
import JsonLd from '@/components/JsonLd';
import ProcessExplorer from '@/components/home/ProcessExplorer';
import { Action, Frame, StatusLine } from '@/components/ui';
import { flagships } from '@/content/projects';
import { award } from '@/content/recognition';
import { services } from '@/content/services';
import type { Project } from '@/content/types';
import { pageMetadata, person } from '@/lib/metadata';
import { site, SITE_URL } from '@/lib/site';

const title = `${site.shortName}, ${site.role} in Algeria`;
export const metadata: Metadata = { ...pageMetadata({ title, description: site.description, path: '/' }), title: { absolute: title } };

/** One flagship project. All of them use the same layout, so the work is what differs. */
function Feature({ project }: { project: Project }) {
  return (
    <article className="feature split">
      <div className="rail rail-follow">
        <h3 className="title"><Link href={`/work/${project.slug}/`}>{project.title}</Link></h3>
        <p>{project.kind}</p>
        <StatusLine project={project} />
        <Link className="case-link" href={`/work/${project.slug}/`}>{project.title} case study <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="stack">
        <div data-reveal><Frame project={project} sizes="(min-width: 960px) 820px, 92vw" /></div>
        {project.featured && (
          <dl className="answers thirds">
            <div><dt>Problem</dt><dd>{project.featured.problem}</dd></div>
            <div><dt>My part</dt><dd>{project.featured.contribution}</dd></div>
            <div><dt>Engineering</dt><dd>{project.featured.engineering}</dd></div>
          </dl>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const { empreinteflex, diwan, archive } = flagships;
  return (
    <>
      <JsonLd data={{ '@graph': [person, { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: site.shortName, publisher: { '@id': person['@id'] } }] }} />

      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="split">
          <div className="portrait">
            <Image src="/media/photos/portrait-main.webp" alt="Mehdi Bouchachi, arms crossed, in front of a wall of green and white patterned tiles" width={1350} height={1800} priority sizes="(min-width: 960px) 400px, 92vw" />
          </div>
          <div className="hero-copy">
            <h1 id="hero-title">From architecture to production.</h1>
            <div>
              <p className="lead"><strong>{site.shortName}, {site.role}</strong></p>
              <p className="lead hero-lead">I design and build reliable web applications, custom business platforms and connected systems, from initial requirements to production deployment.</p>
              <div className="actions">
                <Action href="/contact/">Start a project</Action>
                <Action href="/work/" kind="line">Explore my work</Action>
              </div>
              {site.availability && <p className="quiet">{site.availability}</p>}
            </div>
          </div>
        </div>
        <dl className="facts thirds">
          <div><dt>Second place, Huawei AI Hackathon 2026</dt><dd>Agritech and Environmental Protection</dd></div>
          <div><dt>Empreinte Flex, live commerce platform</dt><dd>From data model to server</dd></div>
          <div><dt>Master 2, Software Engineering</dt><dd>University of Blida 1</dd></div>
        </dl>
      </section>

      <section id="work" className="wrap" aria-labelledby="work-title">
        <div className="sheet split section-title">
          <h2 id="work-title">Selected work</h2>
          <p className="statement">Three systems at different stages. Each one says plainly what runs today and what does not yet.</p>
        </div>
        <Feature project={empreinteflex} />
        <Feature project={diwan} />
        <Feature project={archive} />
        <div className="split more-work"><span /><p><Action href="/work/" kind="line">See all projects</Action></p></div>
      </section>

      <section className="wrap" aria-labelledby="offer-title">
        <div className="sheet split">
          <div className="rail">
            <h2 id="offer-title">What I can build for you</h2>
            <p className="quiet">Start from the problem. The technology comes later, and I will explain the choice.</p>
            <Action href="/services/" kind="line">See services in detail</Action>
          </div>
          <ul className="offer-list">
            {services.map((service) => <li key={service.id}><Link href={`/services/#${service.id}`}><h3>{service.title}</h3><p>{service.outcome}</p></Link></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="process-title"><div className="sheet"><ProcessExplorer /></div></section>

      <section id="recognition" className="wrap" aria-labelledby="honours-title">
        <div className="sheet split">
          <div className="rail">
            <h2 id="honours-title">{award.title}</h2>
            <p className="quiet">{award.category} category, with {award.team.replace('Team', 'team')}.</p>
            <Link className="case-link" href="/recognition/">All recognition and certificates <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <Image data-reveal className="photo" src={award.picture.src} width={award.picture.width} height={award.picture.height} alt={award.picture.alt} sizes="(min-width: 960px) 820px, 92vw" />
        </div>
      </section>

      <section id="about" className="wrap about-home" aria-labelledby="about-title">
        <div className="sheet split">
          <div className="portrait">
            <Image src="/media/photos/portrait-outdoors.webp" width={1800} height={1613} alt="Mehdi Bouchachi outdoors, with palm trees and the sea behind him" sizes="(min-width: 960px) 560px, 115vw" />
          </div>
          <div className="about-text">
            <h2 id="about-title">An engineer for the whole system</h2>
            <p className="lead">I work across the data model, the server, the interface and the machine it runs on, because most real problems sit between them.</p>
            <p className="quiet">My academic background is software engineering at the University of Blida 1. Outside client work I have led front-end projects, taught React and coached competitive programming in the ITC community.</p>
            <p className="quiet">I prefer architectures that are easy to explain, tests that reproduce real failures, and documentation someone else can use.</p>
            <div className="actions">
              <Action href="/about/" kind="line">More about me</Action>
              <a className="action action-line" href={site.cv} download>Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
