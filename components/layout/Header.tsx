'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navigation, site } from '@/lib/site';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const pathname = usePathname() ?? '/';
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => { menu.current?.close(); }, [pathname]);
  useEffect(() => {
    // The menu belongs to small screens. Turning a tablet must not leave it open.
    const wide = window.matchMedia('(min-width: 860px)');
    const onChange = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  const links = navigation.map((item) => (
    <li key={item.href}>
      <Link href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined} onClick={close}>{item.label}</Link>
    </li>
  ));

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="logo-link" aria-label={`${site.shortName}, home`}><Logo /></Link>
        <nav className="header-nav" aria-label="Main"><ul>{links}</ul></nav>
        <div className="header-tools">
          <ThemeToggle />
          <Link className="action action-solid header-cta" href="/contact/">Start a project</Link>
          <button type="button" className="icon-button menu-open" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-top">
          <Link href="/" className="logo-link" aria-label={`${site.shortName}, home`} onClick={close}><Logo /></Link>
          <button type="button" className="icon-button" aria-label="Close menu" onClick={close}><X size={20} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Mobile"><ul>{links}</ul></nav>
        <Link className="action action-solid" href="/contact/" onClick={close}>Start a project</Link>
        <a className="menu-mail" href={`mailto:${site.email}`}>{site.email}</a>
      </dialog>
    </header>
  );
}
