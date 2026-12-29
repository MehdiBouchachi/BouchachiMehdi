import { site } from '@/lib/site';
import { Action } from './ui';

export default function Closing({
  title = 'Let’s build something that works.',
  text = 'Whether you need a custom business application, an e‑commerce platform, or help designing and deploying your software, let’s discuss the problem and find the right solution.',
  href = '/contact/',
}: { title?: string; text?: string; href?: string }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap closing-row">
        <h2 id="closing-title">{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <Action href={href}>Start a project</Action>
            <Action href={`mailto:${site.email}`} kind="line">Email me</Action>
          </div>
        </div>
      </div>
    </section>
  );
}
