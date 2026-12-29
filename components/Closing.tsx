import { site } from '@/lib/site';
import { Action } from './ui';

export default function Closing({
  title = 'Let’s build something that works.',
  text = 'Tell me about the application, the store or the system you have in mind. We will look at the problem first and find the right solution.',
  href = '/contact/',
}: { title?: string; text?: string; href?: string }) {
  return (
    <section className="closing ink" aria-labelledby="closing-title">
      <div className="wrap split">
        <p className="quiet">Based in {site.location}.<br />Remote collaboration worldwide.</p>
        <div className="stack">
          <h2 id="closing-title">{title}</h2>
          <p className="lead">{text}</p>
          <div className="actions">
            <Action href={href}>Start a project</Action>
            <Action href={`mailto:${site.email}`} kind="line">Email me</Action>
          </div>
        </div>
      </div>
    </section>
  );
}
