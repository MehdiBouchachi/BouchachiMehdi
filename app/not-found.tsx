import type { Metadata } from 'next';
import NotFoundArtwork from '@/components/NotFoundArtwork';
import { Action } from '@/components/ui';
import './not-found.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap not-found">
      <div>
        <h1>This page is not on the map.</h1>
        <p className="lead">The address may be old or mistyped. The work is where it always was.</p>
        <div className="actions"><Action href="/work/">Go to work</Action><Action href="/" kind="line">Go to the homepage</Action></div>
      </div>
      <NotFoundArtwork />
    </div>
  );
}
