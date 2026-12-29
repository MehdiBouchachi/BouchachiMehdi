'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { stages } from '@/content/process';

/** One drawing that gains a layer per stage. data-from is the stage that adds the part. */
function SystemDrawing({ stage }: { stage: number }) {
  const shown = (from: number, until = 6) => ({ 'data-from': from, 'data-on': stage >= from && stage <= until ? '' : undefined });
  return (
    <svg className="drawing" viewBox="0 0 640 400" aria-hidden="true" data-stage={stage}>
      <g {...shown(1)}>
        <circle cx="64" cy="176" r="15" /><path d="M36 228c2-20 12-29 28-29s26 9 28 29" />
        <text x="64" y="252" textAnchor="middle">User</text>
      </g>
      <g {...shown(1, 1)}>
        <rect x="190" y="92" width="280" height="190" />
        <path d="M218 132h152M218 164h206M218 196h176M218 228h96" /><text x="190" y="80">Brief</text>
      </g>
      <g {...shown(2)} className="planned">
        <path d="M104 200h70M282 200h58M448 176h52M448 226h52" />
        <rect x="174" y="158" width="108" height="84" /><rect x="340" y="140" width="108" height="122" />
        <path d="M500 152c0-8 20-13 46-13s46 5 46 13v44c0 8-20 13-46 13s-46-5-46-13zM500 152c0 8 20 13 46 13s46-5 46-13" />
        <rect x="500" y="222" width="92" height="48" />
        <text x="228" y="205" textAnchor="middle">Interface</text><text x="394" y="205" textAnchor="middle">API</text>
        <text x="546" y="190" textAnchor="middle">Data</text><text x="546" y="251" textAnchor="middle">Worker</text>
      </g>
      <g {...shown(4)} className="checks">
        <path d="m264 150 7 7 13-15M430 132l7 7 13-15M576 130l7 7 13-15M576 284l7 7 13-15" />
      </g>
      <g {...shown(5)}>
        <rect className="boundary" x="148" y="96" width="468" height="210" />
        <text x="148" y="86">Server</text><rect className="gate" x="138" y="182" width="20" height="36" />
        <text x="142" y="166" textAnchor="end">HTTPS</text>
      </g>
      <g {...shown(6)}>
        <path d="M546 306v42H452" /><path d="m462 340-10 8 10 8" /><rect x="340" y="328" width="108" height="40" />
        <text x="394" y="353" textAnchor="middle">Backup</text><path d="M340 348H228V306" /><path d="m220 316 8-10 8 10" />
        <text x="220" y="353" textAnchor="end">Restore</text>
      </g>
    </svg>
  );
}

export default function ProcessExplorer() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const previous = useRef(0);

  // GSAP draws the parts a stage adds. It loads on the first change of stage; the drawing is complete without it.
  useEffect(() => {
    const from = previous.current;
    previous.current = active;
    if (from === active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let revert = () => {};
    let cancelled = false;
    import('gsap').then(({ gsap }) => {
      if (cancelled || !root.current) return;
      const parts = [...root.current.querySelectorAll<SVGGElement>('[data-on]')].filter((group) => Number(group.dataset.from) > from + 1);
      const context = gsap.context(() => {
        for (const group of parts) {
          const lines = group.querySelectorAll<SVGGeometryElement>('path, rect, circle');
          if (!group.classList.contains('planned')) {
            lines.forEach((line) => {
              const length = line.getTotalLength();
              gsap.fromTo(line, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' });
            });
          }
          gsap.from(group.querySelectorAll('text'), { opacity: 0, duration: 0.4, delay: 0.25 });
        }
      });
      revert = () => context.revert();
    }).catch(() => {});
    return () => { cancelled = true; revert(); };
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const target = event.key === 'Home' ? 0 : event.key === 'End' ? stages.length - 1 : step ? (active + step + stages.length) % stages.length : null;
    if (target === null) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  };

  return (
    <div className="process split" ref={root}>
      <div className="rail">
        <h2 id="process-title">How a system gets built</h2>
        <p className="quiet">Choose a stage to see what it adds and what you receive.</p>
        <div className="process-tabs" role="tablist" aria-label="Engineering stages" onKeyDown={onKeyDown}>
          {stages.map((stage, index) => (
            <button
              key={stage.id} type="button" role="tab" id={`tab-${stage.id}`} aria-controls={`panel-${stage.id}`} aria-selected={index === active}
              tabIndex={index === active ? 0 : -1} ref={(node) => { tabs.current[index] = node; }} onClick={() => setActive(index)}
            >{stage.name}</button>
          ))}
        </div>
      </div>
      <div>
        <div className="process-canvas"><SystemDrawing stage={active + 1} /></div>
        <div className="process-panels">
          {stages.map((stage, index) => (
            <div key={stage.id} role="tabpanel" id={`panel-${stage.id}`} aria-labelledby={`tab-${stage.id}`} hidden={index !== active} tabIndex={0}>
              <h3>{stage.purpose}</h3>
              <dl>
                <div><dt>You receive</dt><dd>{stage.output}</dd></div>
                <div><dt>In practice</dt><dd>{stage.evidence} <Link href={`/work/${stage.project.slug}/`}>See {stage.project.title}</Link></dd></div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
