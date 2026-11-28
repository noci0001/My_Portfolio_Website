import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { site } from '@/content/portfolio';
import './globals.css';

const title = `${site.name} · ${site.role}`;
const preview = process.env.VERCEL_ENV === 'preview';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    title,
    description: site.description,
    siteName: site.name,
    locale: 'en_GB',
    url: site.url,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: !preview, follow: !preview },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
