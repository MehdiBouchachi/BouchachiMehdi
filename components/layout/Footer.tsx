import Link from 'next/link';
import { navigation, site } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer ink">
      <div className="wrap"><div className="split">
        <div>
          <Link href="/" className="logo-link" aria-label={`${site.shortName}, home`}><Logo /></Link>
        </div>
        <div className="halves">
        <nav aria-label="Footer">
          <ul>
            {navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
            <li><Link href="/recognition/">Recognition</Link></li>
          </ul>
        </nav>
        <ul>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub<span className="visually-hidden"> (opens in a new tab)</span></a></li>
          <li><a href={site.cv} download>Download CV</a></li>
        </ul>
        </div>
      </div></div>
    </footer>
  );
}
