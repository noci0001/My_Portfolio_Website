import Link from 'next/link';
import { site } from '@/content/portfolio';

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li><a href={site.github}>GitHub</a></li>
      <li><a href={site.linkedin}>LinkedIn</a></li>
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">SN</span>
          <span>Samuel Nocita</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#toolkit">Toolkit</Link>
          <Link href="/#about">About</Link>
        </nav>
        <Link className="button button-outline header-contact" href="/#contact">Contact</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">SN</span>
          <span>{site.name}</span>
        </Link>
        <span className="eyebrow">{site.location}</span>
        <ContactLinks />
      </div>
    </footer>
  );
}
