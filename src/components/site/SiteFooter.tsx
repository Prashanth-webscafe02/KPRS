import Image from 'next/image';
import Link from 'next/link';
import { company, navGroups, navSingles } from '@/content/company';
import { serviceDesk, YEARS } from '@/content/projects';
import logo from '@/assets/brand/kprs-logo-mark-dark.png';

/** Site footer: brand statement, the full navigation, works address and contacts. */
export default function SiteFooter() {
  const a = company.address;
  return (
    <footer className="ftr" data-tone="dark">
      <div className="wrap">
        <div className="ftr__top">
          <Link href="/" className="ftr__logo" aria-label="KPRS Transformers, home">
            <Image src={logo} alt="" width={190} height={56} unoptimized />
          </Link>
          <p className="ftr__line">
            Power, distribution, dry type and furnace duty transformers, designed, built and tested in Bangalore for {YEARS} years.
          </p>
          <Link href="/contact" className="btn btn--light">Send an enquiry <span className="arr" aria-hidden="true">→</span></Link>
        </div>

        <div className="ftr__grid">
          {navGroups.filter(g => g.label !== 'Manufacturing').map(g => (
            <nav key={g.label} className="ftr__col" aria-label={`${g.label} links`}>
              <p className="ftr__label">{g.label}</p>
              <ul>{g.links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}
          <nav className="ftr__col" aria-label="More links">
            <p className="ftr__label">Works</p>
            <ul>
              <li><Link href="/manufacturing">Manufacturing process</Link></li>
              {navSingles.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="ftr__col ftr__col--wide">
            <p className="ftr__label">Kiran Power Rectification Services Pvt. Ltd.</p>
            <address>{a.street},<br />{a.locality}, {a.city},<br />{a.region}, {a.country}</address>
            <a className="ftr__map" href={company.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps ↗</a>
            <ul className="ftr__contacts">
              {company.phones.map(p => <li key={p.href}><a href={p.href}>{p.label}</a></li>)}
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li className="ftr__svc">Service desk: {serviceDesk.phones.map((p, i) => <span key={p.href}>{i > 0 && ' · '}<a href={p.href}>{p.label}</a></span>)}</li>
            </ul>
          </div>
        </div>

        <div className="ftr__base">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p>BIS licensed · ISO 9001:2015 certified · MSME &amp; SSI registered</p>
          <ul className="ftr__social">
            {company.social.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
