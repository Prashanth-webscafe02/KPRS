import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import EnquiryForm from '@/components/site/EnquiryForm';
import { Crumbs, Lines } from '@/components/site/ui';
import { company } from '@/content/company';
import { media as m, serviceDesk } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact KPRS Transformers, Plot No. 10, Bommasandra–Jigani Link Road, Bangalore. Telephone 080 4207 7095, email sales@kprsindia.com. Service desk 974-115-8600.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const a = company.address;
  return (
    <main id="content" className="pg">
      <section className="ct" data-tone="paper">
        <div className="wrap ct__grid">
          <div className="ct__intro">
            <Crumbs items={[{ label: 'Contact' }]} />
            <p className="eyebrow" data-hero>Contact</p>
            <h1 className="h1" data-hero="lines"><Lines lines={['Send us', <em key="d" className="hl">the duty.</em>]} /></h1>
            <p className="lede" data-hero>Rating, voltage ratio, vector group, site conditions, or simply the problem. The design team replies.</p>

            <dl className="ct__dl" data-hero>
              <div>
                <dt>Sales</dt>
                <dd>{company.phones.map(p => <a key={p.href} href={p.href}>{p.label}</a>)}</dd>
              </div>
              <div>
                <dt>Service desk</dt>
                <dd>
                  {serviceDesk.phones.map(p => <a key={p.href} href={p.href}>{p.label}</a>)}
                  {serviceDesk.email && <a href={`mailto:${serviceDesk.email}`}>{serviceDesk.email}</a>}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">+91 99015 99774</a></dd>
              </div>
              <div>
                <dt>Works</dt>
                <dd>
                  <address>{company.name}<br />{a.street}<br />{a.locality}, {a.city}<br />{a.region}, {a.country}</address>
                  <a className="ct__map" href={company.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps ↗</a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="ct__form" data-hero>
            <h2 className="h3">Product enquiry</h2>
            <Suspense fallback={null}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
      <figure className="ct__photo ph" aria-hidden="true">
        <Image src={m.building} alt="" sizes="100vw" placeholder="blur" />
      </figure>
    </main>
  );
}
