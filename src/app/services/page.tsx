import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/content/company';
import { media as m, serviceDesk, serviceFaqs } from '@/content/projects';
import { Arrow, Lines, PageHead, SecHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Services',
  description: 'KPRS transformer services: periodic oil filtration, attention to minor defects at site, annual maintenance contracts, repair of transformers of any make, and tap-switch to OLTC modification. Service desk 974-115-8600.',
  alternates: { canonical: '/services' },
};

const ITEMS = [
  { ...services.items[0], photo: { src: m.serviceSite1, alt: 'KPRS service engineer testing a transformer at site' } },
  { ...services.items[1], photo: { src: m.siteUgar2, alt: 'KPRS transformers in service at Ugar Sugar Works' } },
  { ...services.items[2], photo: { src: m.coilTeam, alt: 'Windings being reassembled on the core in the KPRS works' } },
  { ...services.items[3], photo: { src: m.ccaOltc, alt: 'Core coil assembly with on-load tap changer' } },
];

export default function ServicesPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        crumbs={[{ label: 'Services' }]}
        eyebrow="Service & maintenance"
        title={['Keeping', 'transformers', 'in service']}
        lede={`${services.intro} Repairs are undertaken on transformers of any manufacturer.`}
        photo={{ src: m.serviceSite2, alt: 'KPRS service engineer working on a transformer at a customer site' }}
      >
        <div className="actions">
          <a href={serviceDesk.phones[0].href} className="btn">Call the service desk <Arrow /></a>
          <a href="#service-desk" className="link-arrow">Service contacts <span className="arr" aria-hidden="true">↓</span></a>
        </div>
      </PageHead>

      <section className="sec" data-tone="paper" aria-labelledby="svc-h">
        <div className="wrap">
          <SecHead eyebrow="What we do" title={['Four services,', 'one department']} />
          <ol className="svc">
            {ITEMS.map((s, i) => (
              <li key={s.title} className={`svc__item ${i % 2 ? 'svc__item--flip' : ''}`}>
                <figure className="ph tint svc__ph" data-reveal="image">
                  <Image src={s.photo.src} alt={s.photo.alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 44vw" />
                </figure>
                <div className="svc__text" data-reveal="stagger">
                  <span className="index">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h2">{s.title}</h3>
                  <p className="lede">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec surface-navy desk" id="service-desk" data-tone="dark" aria-labelledby="desk-h">
        <div className="wrap desk__grid">
          <div>
            <p className="eyebrow" data-reveal>Service desk</p>
            <h2 className="h2" id="desk-h" data-reveal="lines"><Lines lines={['A transformer', 'down? Call us.']} /></h2>
            <p className="muted desk__note" data-reveal>Time-bound response at short notice, case by case, to put the equipment back into use with minimum downtime.</p>
          </div>
          <div className="desk__lines" data-reveal="stagger">
            {serviceDesk.phones.map(p => (
              <a key={p.href} href={p.href} className="desk__phone">
                <span className="desk__lbl">Service line</span>
                <span className="desk__num">{p.label}</span>
                <span className="arr" aria-hidden="true">→</span>
              </a>
            ))}
            {serviceDesk.email && (
              <a href={`mailto:${serviceDesk.email}`} className="desk__phone">
                <span className="desk__lbl">Service email</span>
                <span className="desk__num desk__num--sm">{serviceDesk.email}</span>
                <span className="arr" aria-hidden="true">→</span>
              </a>
            )}
            <Link href="/contact?product=service" className="btn btn--light">Book a service visit <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="sec" data-tone="paper" aria-labelledby="faq-h">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Questions</p>
            <h2 className="h2" id="faq-h" data-reveal>Service FAQs</h2>
          </div>
          <div className="faq" data-reveal="stagger">
            {serviceFaqs.map(f => (
              <details key={f.q}>
                <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta surface-sky" data-tone="paper">
        <div className="wrap cta__grid">
          <div>
            <p className="eyebrow" data-reveal>Annual maintenance</p>
            <h2 className="h2" data-reveal="lines"><Lines lines={['Put your transformer', 'on an AMC']} /></h2>
          </div>
          <div className="cta__side" data-reveal>
            <p className="lede">Periodic oil filtration and attention to minor defects at site, every year, without the botheration of arranging it yourself.</p>
            <div className="actions">
              <Link href="/contact?product=service" className="btn">Request an AMC <Arrow /></Link>
              <a href={serviceDesk.phones[1].href} className="link-arrow">{serviceDesk.phones[1].label} <Arrow /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
