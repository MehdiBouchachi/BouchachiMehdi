'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Picture } from '@/content/types';

/** Thumbnails that open in a native dialog, which keeps focus inside and gives it back on close. */
export default function Gallery({ pictures, label, className = '' }: { pictures: Picture[]; label: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const move = (step: number) => setIndex((current) => (current === null ? null : (current + step + pictures.length) % pictures.length));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  };
  const open = (position: number) => {
    setIndex(position);
    dialog.current?.showModal();
  };
  const picture = index === null ? null : pictures[index];

  return (
    <>
      <ul className={`gallery ${className}`.trim()} aria-label={label}>
        {pictures.map((item, position) => (
          <li key={item.src} data-portrait={item.height > item.width || undefined}>
            <button type="button" onClick={() => open(position)} aria-haspopup="dialog">
              <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes="(min-width: 900px) 420px, 92vw" />
              <span className="visually-hidden">Open larger picture</span>
            </button>
            {item.caption && <p>{item.caption}</p>}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={picture?.caption ?? label}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        {picture && (
          <div className="viewer-body">
            <Image src={picture.src} width={picture.width} height={picture.height} alt={picture.alt} sizes="96vw" />
            <div className="viewer-bar">
              <p aria-live="polite">{picture.caption} <span>{(index ?? 0) + 1} of {pictures.length}</span></p>
              <button type="button" className="icon-button" aria-label="Previous picture" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-button" aria-label="Next picture" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-button" aria-label="Close picture" onClick={() => dialog.current?.close()}><X size={18} aria-hidden="true" /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
