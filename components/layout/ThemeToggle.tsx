'use client';
import { Moon, Sun } from 'lucide-react';

/** The theme lives on <html data-theme>, set before first paint by the script in the root layout. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // Private browsing can refuse storage. The choice then lasts for this page.
    }
  };
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label="Switch between light and dark theme">
      <Moon className="when-light" size={18} aria-hidden="true" />
      <Sun className="when-dark" size={18} aria-hidden="true" />
    </button>
  );
}
