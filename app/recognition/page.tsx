import type { Metadata } from 'next';
import Image from 'next/image';
import Closing from '@/components/Closing';
import Gallery from '@/components/Gallery';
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
      <div className="wrap page-head split">
        <h1>Recognition</h1>
        <p className="statement">Competitions, coaching and community work, with the original certificates.</p>
      </div>
      <section className="wrap" aria-labelledby="award-title">
        <div className="sheet split">
          <div className="rail">
            <h2 id="award-title" className="title">{award.title}</h2>
            <p className="quiet">{award.category}, {award.team}.</p>
          </div>
          <Image className="photo" src={award.picture.src} width={award.picture.width} height={award.picture.height} alt={award.picture.alt} sizes="(min-width: 960px) 820px, 92vw" priority />
        </div>
      </section>
      <section className="wrap" aria-labelledby="list-title">
        <div className="sheet split">
          <h2 id="list-title" className="title">All recognition</h2>
          <ol className="rows">
            {recognitions.map((item) => <li key={item.title}><p>{item.year}</p><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}
          </ol>
        </div>
      </section>
      <section className="wrap" id="certificates" aria-labelledby="certificates-title">
        <div className="sheet split"><h2 id="certificates-title" className="title">Certificates</h2><p className="quiet">Photographs of the originals. Select one to read it.</p></div>
        <Gallery pictures={certificates} label="Certificates" />
      </section>
      <section className="wrap" id="gallery" aria-labelledby="photos-title">
        <div className="sheet split"><h2 id="photos-title" className="title">Photographs</h2><p className="quiet">Competitions, university events and the community.</p></div>
        <Gallery pictures={photographs} label="Photographs" />
      </section>
      <Closing />
    </>
  );
}
