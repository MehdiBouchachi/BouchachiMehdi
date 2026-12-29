import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Closing from '@/components/Closing';
import JsonLd from '@/components/JsonLd';
import SystemMap from '@/components/SystemMap';
import ProcessExplorer from '@/components/home/ProcessExplorer';
import { Action, Shot, StatusLine } from '@/components/ui';
import { flagships } from '@/content/projects';
import { award, recognitions } from '@/content/recognition';
import { services } from '@/content/services';
import type { Project } from '@/content/types';
import { pageMetadata, person } from '@/lib/metadata';
import { site, SITE_URL } from '@/lib/site';

const title = `${site.shortName}, ${site.role} in Algeria`;
export const metadata: Metadata = { ...pageMetadata({ title, description: site.description, path: '/' }), title: { absolute: title } };

function Answers({ project }: { project: Project }) {
  if (!project.featured) return null;
  return (
    <dl className="answers">
      <div><dt>Problem</dt><dd>{project.featured.problem}</dd></div>
      <div><dt>My part</dt><dd>{project.featured.contribution}</dd></div>
      <div><dt>Engineering</dt><dd>{project.featured.engineering}</dd></div>
    </dl>
  );
}

function FeatureHead({ project }: { project: Project }) {
  return (
    <div className="feature-head">
      <h3><Link href={`/work/${project.slug}/`}>{project.title}</Link></h3>
      <p className="feature-kind">{project.kind}</p>
      <StatusLine project={project} />
    </div>
  );
}

const CaseLink = ({ project }: { project: Project }) => (
  <Link className="case-link" href={`/work/${project.slug}/`}>{project.title} case study <ArrowRight size={18} aria-hidden="true" /></Link>
);

export default function Home() {
  const { empreinteflex, diwan, archive } = flagships;
  return (
    <>
      <JsonLd data={{ '@graph': [person, { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: site.shortName, publisher: { '@id': person['@id'] } }] }} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">From architecture to production.</h1>
          <p className="hero-role">{site.shortName}, {site.role}</p>
          <p className="hero-lead">I design and build reliable web applications, custom business platforms and connected systems, from initial requirements to production deployment.</p>
          <div className="actions">
            <Action href="/contact/">Start a project</Action>
            <Action href="/work/" kind="line">Explore my work</Action>
          </div>
          <p className="hero-place">Based in Blida, Algeria. Remote collaboration worldwide.{site.availability && <strong> {site.availability}</strong>}</p>
        </div>
        <div className="hero-portrait">
          <Image src="/media/photos/portrait-main.webp" alt="Mehdi Bouchachi, arms crossed, in front of a wall of green and white patterned tiles" width={1350} height={1800} priority sizes="(min-width: 900px) 42vw, 100vw" />
        </div>
      </section>

      <section className="proof" aria-label="Background">
        <dl className="wrap">
          <div><dt>Second place</dt><dd>Huawei AI Hackathon 2026, Agritech and Environmental Protection</dd></div>
          <div><dt>Live commerce platform</dt><dd>Empreinte Flex, from data model to server</dd></div>
          <div><dt>Master 2, Software Engineering</dt><dd>University of Blida 1</dd></div>
          <div><dt>Competitive programming coach</dt><dd>ITCP, 2024 and 2025</dd></div>
        </dl>
      </section>

      <section id="work" aria-labelledby="work-title">
        <div className="wrap section-head">
          <h2 id="work-title">Selected work</h2>
          <p>Three systems at different stages. Each one says plainly what runs today and what does not yet.</p>
        </div>

        <article className="wrap feature-flex">
          <div className="flex-stage" data-reveal>
            <Shot picture={empreinteflex.cover!} sizes="(min-width: 1320px) 1000px, 92vw" className="flex-shop" />
            <Shot picture={{ src: '/work/ef-staff-dashboard.webp', width: 1800, height: 1125, alt: 'Staff dashboard with showroom sales and recent orders, filled with sample data' }} sizes="(min-width: 900px) 560px, 80vw" className="flex-staff" />
          </div>
          <div className="feature-text">
            <FeatureHead project={empreinteflex} />
            <div><Answers project={empreinteflex} /><CaseLink project={empreinteflex} /></div>
          </div>
        </article>

        <article className="wrap feature-diwan">
          <div>
            <FeatureHead project={diwan} />
            <Answers project={diwan} />
            <CaseLink project={diwan} />
          </div>
          <div className="diwan-map" data-reveal><SystemMap diagram={diwan.diagram!} compact /></div>
        </article>

        <article className="feature-archive ink">
          <Shot picture={archive.cover!} sizes="100vw" />
          <div className="wrap feature-text">
            <FeatureHead project={archive} />
            <div><Answers project={archive} /><CaseLink project={archive} /></div>
          </div>
        </article>

        <p className="wrap more-work"><Link className="case-link" href="/work/">See all projects <ArrowRight size={18} aria-hidden="true" /></Link></p>
      </section>

      <section className="offer" aria-labelledby="offer-title">
        <div className="wrap offer-grid">
          <div className="offer-intro">
            <h2 id="offer-title">What I can build for you</h2>
            <p>Start from the problem. The technology comes later, and I will explain the choice.</p>
            <Action href="/services/" kind="line">See services in detail</Action>
          </div>
          <ul className="offer-list">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services/#${service.id}`}>
                  <h3>{service.title}</h3>
                  <p className="offer-problem">{service.problem}</p>
                  <p>{service.outcome}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="process-title">
        <div className="section-head">
          <h2 id="process-title">How a system gets built</h2>
          <p>Six stages, one drawing. Choose a stage to see what it adds and what you receive.</p>
        </div>
        <ProcessExplorer />
      </section>

      <section id="recognition" className="honours" aria-labelledby="honours-title">
        <figure data-reveal><Shot picture={award.picture} sizes="(min-width: 900px) 62vw, 100vw" /></figure>
        <div className="honours-text">
          <h2 id="honours-title">{award.title}</h2>
          <p className="lead">{award.category} category, with {award.team.toLowerCase().replace('itc randoms', 'ITC Randoms')}.</p>
          <ul>
            {[recognitions[1], recognitions[3], recognitions[4]].map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.year}</span></li>)}
          </ul>
          <Link className="case-link" href="/recognition/">All recognition and certificates <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="about" className="wrap about-home" aria-labelledby="about-title">
        <div className="about-home-text">
          <h2 id="about-title">An engineer for the whole system</h2>
          <p className="lead">I work across the data model, the server, the interface and the machine it runs on, because most real problems sit between them.</p>
          <p>My academic background is software engineering at the University of Blida 1. Outside client work I have led front-end projects, taught React and coached competitive programming in the ITC community.</p>
          <p>I prefer architectures that are easy to explain, tests that reproduce real failures, and documentation someone else can use.</p>
          <div className="actions">
            <Action href="/about/">More about me</Action>
            <a className="action action-line" href={site.cv} download>Download CV</a>
          </div>
        </div>
        <Image data-reveal src="/media/photos/portrait-outdoors.webp" width={1800} height={1613} alt="Mehdi Bouchachi outdoors, with palm trees and the sea behind him" sizes="(min-width: 900px) 45vw, 92vw" />
      </section>

      <Closing />
    </>
  );
}
