import type { SystemDiagram } from '@/content/types';

/** Architecture drawing in plain HTML: it reflows on a phone, and its text can be read, selected and translated. */
export default function SystemMap({ diagram }: { diagram: SystemDiagram }) {
  return (
    <div className="system-map" role="group" aria-label={diagram.label}>
      <ol>
        {diagram.tiers.map((tier) => (
          <li key={tier.name} className="tier">
            <p className="tier-name">{tier.name}</p>
            <ul className="tier-nodes">
              {tier.nodes.map((node) => (
                <li key={node.name} className="node">
                  <strong>{node.name}</strong>
                  <span>{node.detail}</span>
                </li>
              ))}
            </ul>
            {tier.linkToNext && <p className="tier-link"><span>{tier.linkToNext}</span></p>}
          </li>
        ))}
      </ol>
      {diagram.aside && <p className="system-aside"><strong>{diagram.aside.name}.</strong> {diagram.aside.detail}</p>}
    </div>
  );
}
