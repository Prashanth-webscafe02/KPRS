import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { about, company, qualityPolicy } from '@/content/company';
import { media as m, YEARS } from '@/content/projects';
import { Arrow, CtaBand, PageHead, SecHead, Words } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'About the company',
  description: `Kiran Power Rectification Services (KPRS), Bangalore: established in 1992, ${YEARS} years of designing and manufacturing power and distribution transformers.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        crumbs={[{ label: 'About company' }]}
        eyebrow={`Established ${company.established} · Bangalore`}
        title={['A transformer', 'company, since 1992']}
        lede={about.intro}
        photo={{ src: m.building, alt: 'The KPRS works, Kiran Power Rectification Services Pvt. Ltd., Bommasandra' }}
      />

      <section className="sec" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Our story</p>
            <p className="split__big" data-reveal><span data-count={YEARS}>{YEARS}</span><span>years</span></p>
          </div>
          <div className="prose prose--lg" data-reveal="stagger">
            {about.paragraphs.map(p => <p key={p}>{p}</p>)}
            <p>{about.outlook}</p>
          </div>
        </div>
      </section>

      <section className="bleed-pair" data-tone="paper" aria-label="The shop floor">
        <figure className="ph" data-reveal="image"><Image src={m.coilLift} alt="KPRS technicians lowering a winding onto the core" placeholder="blur" sizes="(max-width: 860px) 100vw, 58vw" /></figure>
        <figure className="ph" data-reveal="image"><Image src={m.coilTeam} alt="Windings being assembled on the core in the KPRS works" placeholder="blur" sizes="(max-width: 860px) 100vw, 42vw" /></figure>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Leadership</p>
          </div>
          <div>
            <p className="statement" data-reveal="words"><Words text={about.promoter} /></p>
          </div>
        </div>
      </section>

      <section className="sec surface-navy" data-tone="dark">
        <div className="wrap">
          <SecHead eyebrow="Vision & principles" title={['Value for money,', 'and power that', 'stays on']} intro={about.vision} />
          <ol className="numlist numlist--dark" data-reveal="stagger">
            {about.principles.map((p, i) => <li key={p}><span className="index">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec surface-mist" data-tone="paper">
        <div className="wrap">
          <SecHead eyebrow="Quality policy" title={['Quality as', 'a habit']}
            action={<Link href="/standards" className="link-arrow">Standards &amp; guidelines <Arrow /></Link>} />
          <ol className="numlist" data-reveal="stagger">
            {qualityPolicy.map((p, i) => <li key={p}><span className="index">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap">
          <SecHead eyebrow="Registrations" title={['Licensed, certified', 'and registered']}
            action={<Link href="/certifications" className="link-arrow">View the certificates <Arrow /></Link>} />
          <ul className="regs" data-reveal="stagger">
            {about.registrations.map(r => <li key={r.k}><strong>{r.k}</strong><span>{r.v}</span></li>)}
          </ul>
        </div>
      </section>

      <CtaBand title={['See how a KPRS', 'transformer is built']} body="Eight stages, from core assembly to dispatch, all in-house at Bommasandra."
        primary={{ href: '/manufacturing', label: 'Manufacturing process' }} secondary={{ href: '/contact', label: 'Contact us' }} />
    </main>
  );
}

