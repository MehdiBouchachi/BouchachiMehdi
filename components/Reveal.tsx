'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Lets elements marked data-reveal rise slightly when they first scroll into view.
 * They are only moved, never hidden, and only when they start below the fold, so the page
 * reads the same if this script does not run.
 */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 700px)').matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute('data-waiting');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const element of waiting) {
      element.setAttribute('data-waiting', '');
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of waiting) element.removeAttribute('data-waiting');
    };
  }, [pathname]);
  return null;
}
