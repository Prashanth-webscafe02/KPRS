import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { infrastructure, testEquipment } from '@/content/company';
import { media as m } from '@/content/projects';
import { Arrow, CtaBand, Lines, PageHead, SecHead } from '@/components/site/ui';
import ViewerGrid from '@/components/site/ViewerGrid';

export const metadata: Metadata = {
  title: 'Infrastructure & facilities',
  description: 'The KPRS works at Bommasandra Industrial Area, Bangalore: in-house design and engineering, winding, vacuum drying, fabrication, painting and a test bay with 70 kV and 170 kV HV test transformers.',
  alternates: { canonical: '/infrastructure' },
};

export default function InfrastructurePage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="wide"
        crumbs={[{ label: 'Company', href: '/about' }, { label: 'Infrastructure & facilities' }]}
        eyebrow={infrastructure.location}
        title={['Every assembly,', 'made in-house']}
        lede="Our manufacturing unit at Bommasandra Industrial Area holds the whole job: design, winding, core and coil assembly, drying, tanking, testing and finishing."
        photo={{ src: m.shopFloorAerial, alt: 'The KPRS shop floor from above, with winding machines and assembly bays' }}
      />

      <section className="sec" data-tone="paper">
        <div className="wrap">
          <SecHead eyebrow="Manufacturing capabilities" title={['Design is', 'our strength']} />
          <div className="two-col" data-reveal="stagger">
            <div>
              <h3 className="h3">In-house design &amp; engineering</h3>
              <p>{infrastructure.design}</p>
            </div>
            <div>
              <h3 className="h3">Production</h3>
              <p>{infrastructure.production}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec surface-mist" data-tone="paper" aria-labelledby="fac-h">
        <div className="wrap">
          <header className="sechead">
            <div className="sechead__main">
              <p className="eyebrow" data-reveal>In-house facilities</p>
              <h2 className="h2" id="fac-h" data-reveal="lines"><Lines lines={['On the', 'shop floor']} /></h2>
            </div>
            <p className="muted sechead__intro" data-reveal>Photographs from the KPRS works. Select any to view it larger.</p>
          </header>
          <div data-reveal>
            <ViewerGrid className="facgrid" label="Facility photographs" sizes="(max-width: 860px) 50vw, 33vw"
              items={[
                ...infrastructure.photos.map(p => ({ ...p, title: p.alt })),
                { src: m.ovenCca, alt: 'Core coil assembly inside the vacuum drying oven', title: 'Vacuum drying oven' },
                { src: m.ccaHv, alt: 'Core coil assembly on the assembly floor', title: 'Core coil assembly' },
                { src: m.coilLift, alt: 'Windings lowered onto the core with the overhead crane', title: 'EOT crane at work' },
                { src: m.worksAerial, alt: 'KPRS works building, Bommasandra, from above', title: 'The works, Bommasandra' },
                { src: m.shopFloorClean, alt: 'Dust-free shop floor', title: 'Dust-free shop floor' },
                { src: m.coreLiftingStructure, alt: 'Core lifting structure, for cores up to 30 MVA', title: 'Core lifting structure' },
              ]} />
          </div>
        </div>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap lists2">
          <div>
            <p className="eyebrow" data-reveal>Plant &amp; machinery</p>
            <h2 className="h3 lists2__h" data-reveal>{infrastructure.machinery.length} items of plant</h2>
            <ol className="machinery machinery--one" data-reveal="stagger">
              {infrastructure.machinery.map((x, i) => <li key={x}><span className="index">{String(i + 1).padStart(2, '0')}</span>{x}</li>)}
            </ol>
          </div>
          <div>
            <p className="eyebrow" data-reveal>Test &amp; measuring equipment</p>
            <h2 className="h3 lists2__h" data-reveal>The test bay</h2>
            <ol className="machinery machinery--one" data-reveal="stagger">
              {testEquipment.map((x, i) => (
                <li key={x.name}><span className="index">{String(i + 1).padStart(2, '0')}</span><span>{x.name}{x.detail && <span className="muted"> · {x.detail}</span>}</span></li>
              ))}
            </ol>
            <Link href="/manufacturing/testing-and-inspection" className="link-arrow" data-reveal>Testing &amp; inspection <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="bleed-pair bleed-pair--rev" data-tone="paper" aria-label="Facility photographs">
        <figure className="ph" data-reveal="image"><Image src={m.ovenDoor} alt="Vacuum drying oven door" placeholder="blur" sizes="(max-width: 860px) 100vw, 42vw" /></figure>
        <figure className="ph" data-reveal="image"><Image src={m.coilStore} alt="Tap-changer racks and a finished winding" placeholder="blur" sizes="(max-width: 860px) 100vw, 58vw" /></figure>
      </section>

      <CtaBand title={['Visit the works']} body="Customers visit for inspection, vendor development and audits. Arrange a visit with the sales team."
        primary={{ href: '/contact', label: 'Arrange a visit' }} secondary={{ href: '/manufacturing', label: 'Manufacturing process' }} />
    </main>
  );
}
