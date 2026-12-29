import type { Metadata } from 'next';
import InquiryForm from '@/components/contact/InquiryForm';
import { emailIsConfigured } from '@/lib/mailer';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Start a project',
  description: 'Tell Mehdi Bouchachi about your web application, online store, backend, architecture or deployment project.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <div className="wrap contact split">
      <div className="contact-side rail">
        <h1>Start a project</h1>
        <p className="lead">Describe the situation in your own words. You do not need a specification.</p>
        <h2>What helps me answer well</h2>
        <ul>
          <li>Who will use it, and what they do today</li>
          <li>What goes wrong, or costs time</li>
          <li>Anything already decided: a date, a system, a limit</li>
        </ul>
        <h2>Prefer email?</h2>
        <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>I work from {site.location}, in English and Arabic.</p>
      </div>
      <InquiryForm delivery={emailIsConfigured() ? 'server' : 'email'} />
    </div>
  );
}
