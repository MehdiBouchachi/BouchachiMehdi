import type { Block } from '@/content/types';
import { Shot } from '@/components/ui';
import SystemMap from '@/components/SystemMap';

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <div className="prose">{block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>;
    case 'list':
      return <ul className="plain-list prose">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case 'facts':
      return <dl className="rows">{block.items.map((item) => <div key={item.term}><dt>{item.term}</dt><dd>{item.detail}</dd></div>)}</dl>;
    case 'decisions':
      return (
        <dl className="rows">
          {block.items.map((item) => (
            <div key={item.decision}>
              <dt>{item.decision}</dt>
              <dd>{item.reason}{item.tradeoff && <span className="tradeoff"><b>The price:</b> {item.tradeoff}</span>}</dd>
            </div>
          ))}
        </dl>
      );
    case 'compare':
      return (
        <div className="compare">
          {[block.before, block.after].map((side) => (
            <div key={side.label}><h3 className="list-title">{side.label}</h3><ul>{side.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
          ))}
        </div>
      );
    case 'diagram':
      return <figure><SystemMap diagram={block.diagram} /><figcaption>{block.caption}</figcaption></figure>;
    case 'pictures':
      return (
        <div className={`pictures pictures-${block.layout ?? 'single'}`}>
          {block.pictures.map((picture) => (
            <figure key={picture.src}>
              <Shot picture={picture} sizes={block.layout === 'single' ? '(min-width: 1100px) 900px, 92vw' : '(min-width: 1100px) 440px, 92vw'} />
              {picture.caption && <figcaption>{picture.caption}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case 'progress':
      return (
        <div className="progress">
          <div><h3 className="list-title">Implemented</h3><ul data-done>{block.done.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h3 className="list-title">{block.nextLabel ?? 'Not done yet'}</h3><ul>{block.next.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
      );
    case 'evidence':
      return (
        <div className="evidence">
          <table>
            <thead><tr><th scope="col">Check</th><th scope="col">Result</th></tr></thead>
            <tbody>{block.rows.map((row) => <tr key={row.check}><th scope="row">{row.check}</th><td>{row.result}</td></tr>)}</tbody>
          </table>
          <p className="note">{block.note}</p>
        </div>
      );
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => <BlockView key={index} block={block} />);
}
