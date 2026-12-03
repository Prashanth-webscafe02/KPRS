import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono, Inter } from 'next/font/google';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Preloader from '@/components/site/Preloader';
import SmoothScroll from '@/components/site/SmoothScroll';
import PageMotion from '@/components/site/PageMotion';
import { company } from '@/content/company';
import { YEARS } from '@/content/projects';
import '@/styles/base.css';
import '@/styles/chrome.css';
import '@/styles/sections.css';
import '@/styles/pages.css';

// Typography
//   Archivo (variable width)  display and headings, set slightly expanded
//   Inter                     body copy and interface text
//   IBM Plex Mono             labels, indices and technical values
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(company.officialSite),
  title: {
    default: 'KPRS Transformers: power, distribution, dry type and furnace duty transformer manufacturers, Bangalore',
    template: '%s · KPRS Transformers',
  },
  description:
    `Kiran Power Rectification Services (KPRS), Bangalore: transformer manufacturer for ${YEARS} years. Power transformers to 50 MVA and the 132 kV class, distribution, dry type and furnace duty transformers, designed, built and routine-tested in-house. BIS licensed, ISO 9001:2015 certified.`,
  icons: { icon: '/brand/kprs-logo-footer.png' },
  openGraph: { siteName: 'KPRS Transformers', type: 'website', locale: 'en_IN' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b2341',
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  alternateName: company.brand,
  url: company.officialSite,
  logo: `${company.officialSite}/templates/constructone/images/kiranlogo.png`,
  foundingDate: String(company.established),
  email: company.email,
  telephone: company.phones.map(p => p.href.replace('tel:', '')),
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    addressCountry: 'IN',
  },
  sameAs: company.social.map(s => s.href),
};

// Runs before first paint:
//  - `js` class (motion initial states apply only with JavaScript)
//  - palette: ?theme=steel | ?theme=sky, remembered in sessionStorage
//  - intro-seen: skip the preloader after the first page of a session
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=sessionStorage,t=new URLSearchParams(location.search).get('theme');if(t==='steel'||t==='sky')s.setItem('kprs-theme',t);t=s.getItem('kprs-theme');if(t==='steel')d.setAttribute('data-theme','steel');if(s.getItem('kprs-intro'))d.classList.add('intro-seen');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script sets classes and data-theme before hydration.
    <html lang="en-IN" className={`${archivo.variable} ${inter.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Preloader />
        <SiteHeader />
        {children}
        <SiteFooter />
        <SmoothScroll />
        <PageMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
