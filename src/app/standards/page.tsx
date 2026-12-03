import type { Metadata } from 'next';
import Image from 'next/image';
import { qualityPolicy, standards, testEquipment } from '@/content/company';
import { media as m } from '@/content/projects';
import { CtaBand, PageHead, SecHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Standards & guidelines',
  description: 'Standards KPRS transformers are built and tested to: IS 2026 and IEC 60076 for power transformers, IS 1180 for distribution transformers and BEE energy-efficiency levels, IS 11171 for dry type.',
  alternates: { canonical: '/standards' },
};

// From guidelines.php, process.php and the product pages of kprs.in.
const GUIDELINES = [
  'Energy-efficient transformers to the levels recommended by the Bureau of Energy Efficiency (BEE).',
  'Energy-efficiency levels as per IS 1180:2014 and its amendments.',
  'IS 2026, the standard for power transformers.',
];

export default function StandardsPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Standards & guidelines' }]}
        eyebrow="Standards & guidelines"
        title={['Built to', 'the standard']}
        lede="Every KPRS transformer is designed to the Indian and international standard for its type, and routine-tested before it leaves the works."
        photo={{ src: m.testDesk, alt: 'Test control desk in the KPRS test area' }}
      />

      <section className="sec" data-tone="paper">
        <div className="wrap">
          <SecHead eyebrow="Guidelines" title={['What we', 'build to']} />
          <ol className="numlist" data-reveal="stagger">
            {GUIDELINES.map((g, i) => <li key={g}><span className="index">{String(i + 1).padStart(2, '0')}</span><p>{g}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec surface-mist" data-tone="paper">
        <div className="wrap">
          <SecHead eyebrow="Standards" title={['Standards by', 'product']} />
          <table className="spec" data-reveal>
            <caption className="sr-only">Standards applied by KPRS</caption>
            <thead><tr><th scope="col">Standard</th><th scope="col">Scope</th></tr></thead>
            <tbody>{standards.map(s => <tr key={s.code}><th scope="row">{s.code}</th><td>{s.scope}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Testing</p>
            <h2 className="h2" data-reveal>100% routine testing</h2>
            <p className="muted" data-reveal>All transformers manufactured are routine-tested as per IS 2026 and IS 1180. Test reports and certificates for each unit are made available to the customer.</p>
            <figure className="ph split__ph" data-reveal="image"><Image src={m.coilStore} alt="Tap-changer racks and a finished winding near the test area" placeholder="blur" sizes="(max-width: 860px) 100vw, 36vw" /></figure>
          </div>
          <ol className="machinery machinery--one" data-reveal="stagger">
            {testEquipment.map((x, i) => (
              <li key={x.name}><span className="index">{String(i + 1).padStart(2, '0')}</span><span>{x.name}{x.detail && <span className="muted"> · {x.detail}</span>}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec surface-navy" data-tone="dark">
        <div className="wrap">
          <SecHead eyebrow="Quality policy" title={['Quality in', 'every function']} />
          <ol className="numlist numlist--dark" data-reveal="stagger">
            {qualityPolicy.map((p, i) => <li key={p}><span className="index">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <CtaBand title={['Specify to', 'your standard']} body="Tell us the standard, rating and duty, and the design team will respond."
        primary={{ href: '/contact', label: 'Send an enquiry' }} secondary={{ href: '/certifications', label: 'Certifications' }} />
    </main>
  );
}
