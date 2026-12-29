import type { Metadata } from 'next';
import Closing from '@/components/Closing';
import Gallery from '@/components/Gallery';
import { Shot } from '@/components/ui';
import { award, certificates, photographs, recognitions } from '@/content/recognition';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Recognition',
  description: 'Second place at the Huawei AI Hackathon 2026, competitive programming coaching, and certificates from ITC and the University of Blida 1.',
  path: '/recognition/',
});

export default function RecognitionPage() {
  return (
    <>
      <div className="wrap page-head">
        <h1>Recognition</h1>
        <p className="lead">Competitions, coaching and community work, with the original certificates.</p>
      </div>
      <figure className="wrap award-figure">
        <Shot picture={award.picture} sizes="(min-width: 1320px) 1210px, 92vw" priority />
        <figcaption>{award.title}. {award.category}, {award.team}.</figcaption>
      </figure>
      <section className="wrap" aria-labelledby="list-title">
        <h2 id="list-title" className="visually-hidden">All recognition</h2>
        <ol className="history">
          {recognitions.map((item) => <li key={item.title}><p>{item.year}</p><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}
        </ol>
      </section>
      <section className="wrap" id="certificates" aria-labelledby="certificates-title">
        <div className="section-head"><h2 id="certificates-title">Certificates</h2><p>Photographs of the originals. Select one to read it.</p></div>
        <Gallery pictures={certificates} label="Certificates" />
      </section>
      <section className="wrap" id="gallery" aria-labelledby="photos-title">
        <div className="section-head"><h2 id="photos-title">Photographs</h2></div>
        <Gallery pictures={photographs} label="Photographs" className="gallery-photos" />
      </section>
      <Closing />
    </>
  );
}
