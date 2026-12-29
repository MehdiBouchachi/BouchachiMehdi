import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Closing from '@/components/Closing';
import JsonLd from '@/components/JsonLd';
import { Action } from '@/components/ui';
import { expertise } from '@/content/expertise';
import { findProject } from '@/content/projects';
import { pageMetadata, person } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: 'Mehdi Bouchachi is a full-stack software engineer from Blida, Algeria, working across software architecture, backend, interfaces and infrastructure.',
  path: '/about/',
});

const history = [
  { period: '2023 to present', title: 'Freelance web developer', detail: 'Websites and web applications for clients, from requirements to deployment. One Next.js project runs on Windows Server behind Nginx and restarts by itself after a crash or a power cut.' },
  { period: '2025 to present', title: 'Master 2, Software Engineering', detail: 'University of Blida 1. AeroLab V2 is my Master 2 redesign of an aeroponic control system.' },
  { period: '2024 and 2025', title: 'ITCP coach', detail: 'Prepared participants for two editions of a competitive programming event.' },
  { period: '2023 to 2024', title: 'Front-end team lead and React instructor, IT Community', detail: 'Led front-end projects, taught React, reviewed code and guided members through practical work.' },
  { period: '2022 to 2025', title: 'Licence, Information Systems and Software Engineering', detail: 'University of Blida 1.' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ '@type': 'ProfilePage', mainEntity: person }} />
      <div className="wrap about-head split">
        <div className="portrait">
          <Image src="/media/photos/portrait-side.webp" width={1350} height={1800} priority alt="Mehdi Bouchachi looking to the side, beside a wall of green and white patterned tiles" sizes="(min-width: 960px) 400px, 92vw" />
        </div>
        <div className="about-text">
          <h1>Bouchachi Mohamed Mehdi</h1>
          <p className="statement">I am a full-stack software engineer in Blida, Algeria. I design systems, build them, and look after them once they run.</p>
          <p className="quiet">I started with interfaces. The questions I kept meeting were behind them: who may do this, what happens when two people click together, what is left after the server restarts. Following those questions led me to architecture, databases and infrastructure.</p>
          <p className="quiet">Today I work on all of these layers, for businesses, for university projects and for the technical community around me.</p>
          <div className="actions">
            <a className="action action-solid" href={site.cv} download>Download CV</a>
            <Action href={site.github} kind="line">GitHub</Action>
          </div>
        </div>
      </div>

      <section className="wrap" aria-labelledby="principles-title">
        <div className="sheet split">
          <h2 id="principles-title">How I think about software</h2>
          <dl className="rows">
          <div><dt>Simple until proven otherwise</dt><dd>One application and one database solve most business problems. I add a moving part when I can name the reason, and I write that reason down.</dd></div>
          <div><dt>Rules belong close to the data</dt><dd>An interface can hide a button. Only the server and the database can guarantee that something never happens.</dd></div>
          <div><dt>Say what is true</dt><dd>A system should show “unknown” when it does not know. I try to report my own work the same way, including what was not tested.</dd></div>
          <div><dt>Leave it readable</dt><dd>Someone else will open this code at a bad moment. Names, tests and a short runbook are written for that person.</dd></div>
        </dl>
        </div>
      </section>

      <section className="wrap" aria-labelledby="history-title">
        <div className="sheet split">
          <h2 id="history-title">Experience and education</h2>
          <ol className="rows">
            {history.map((item) => <li key={item.title}><p>{item.period}</p><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section id="expertise" className="wrap" aria-labelledby="expertise-title">
        <div className="sheet split">
          <div className="rail">
            <h2 id="expertise-title">Technical expertise</h2>
            <p className="quiet">Listed with the projects where I used it, so you can judge the depth yourself.</p>
          </div>
          <div>
          {expertise.map((group) => (
            <div key={group.area} className="expertise-row">
              <div><h3>{group.area}</h3><p>{group.note}</p></div>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>
                      {item.projects.length === 0 && 'University and earlier work'}
                      {item.projects.map((slug, index) => <span key={slug}>{index > 0 && ', '}<Link href={`/work/${slug}/`}>{findProject(slug)?.title}</Link></span>)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="wrap community" aria-labelledby="community-title">
        <div className="sheet split">
          <div className="rail">
            <h2 id="community-title">Community</h2>
            <p className="quiet">Teaching is how I check that I understand something. In the ITC community I have mentored developers, coached competitive programming and worked in the technical team that keeps events running.</p>
            <p className="quiet">For the University of Blida 1, I designed and deployed the websites of two academic events in 2026.</p>
            <Action href="/recognition/" kind="line">Recognition and certificates</Action>
          </div>
          <Image className="photo" data-reveal src="/media/photos/university-pedagogy.webp" width={1280} height={960} alt="Mehdi receiving a certificate from two members of the University of Blida 1" sizes="(min-width: 960px) 820px, 92vw" />
        </div>
      </section>
      <Closing />
    </>
  );
}
