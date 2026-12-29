import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { DM_Sans, Manrope, Newsreader } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Reveal from '@/components/Reveal';
import { site, SITE_URL } from '@/lib/site';
import './globals.css';

const display = Manrope({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.shortName}, ${site.role}`, template: `%s | ${site.shortName}` },
  description: site.description,
  authors: [{ name: site.name, url: SITE_URL }],
};

export const viewport: Viewport = {
  themeColor: [{ color: '#fafaf8' }],
};

/** Runs before the first paint. Light is the default; only a visitor's own choice changes it. */
const themeScript = `try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
