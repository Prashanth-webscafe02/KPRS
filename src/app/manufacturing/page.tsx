import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { infrastructure, process } from '@/content/company';
import { media as m } from '@/content/projects';
import { Arrow, CtaBand, Lines, PageHead } from '@/components/site/ui';
import StageRail from '@/components/site/StageRail';
import ViewerGrid from '@/components/site/ViewerGrid';

export const metadata: Metadata = {
  title: 'Manufacturing process',
  description: 'How KPRS builds a transformer, in eight in-house stages: core assembly, winding, core coil assembly, drying, tank assembly, final assembly, testing and inspection, painting and dispatch.',
  alternates: { canonical: '/manufacturing' },
};

export default function ManufacturingPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="wide"
        crumbs={[{ label: 'Manufacturing process' }]}
        eyebrow="Manufacturing process · 8 stages"
        title={['From core', 'to dispatch,', 'under one roof']}
        lede="Every assembly and sub-assembly of a KPRS transformer is produced in-house and checked by stage inspection. Follow the eight stages below, or open any one for its detail and photographs."
        photo={{ src: m.coilLift, alt: 'KPRS technicians lowering a winding onto the core' }}
      />

      <section className="mfg" data-tone="paper" aria-label="The eight stages">
        <div className="wrap mfg__grid">
          <StageRail stages={process.map(({ slug, no, title }) => ({ slug, no, title }))} />
          <ol className="mfg__stages">
            {process.map((s, i) => (
              <li key={s.slug} id={`stage-${s.slug}`} className={`stage ${i % 2 ? 'stage--alt' : ''}`}>
                <Link href={`/manufacturing/${s.slug}`} className="stage__media" aria-label={`${s.title}: open stage`} tabIndex={-1}>
                  <figure className={`ph tint ${s.cover.studio ? 'studio' : ''}`} data-reveal="image">
                    <Image src={s.cover.src} alt={s.cover.alt} placeholder={s.cover.studio ? 'empty' : 'blur'} sizes="(max-width: 860px) 100vw, 46vw" />
                  </figure>
                  {s.photos[1] && !s.photos[1].studio && (
                    <figure className="ph stage__sub" data-parallax="10">
                      <Image src={s.photos[1].src} alt="" placeholder="blur" sizes="(max-width: 860px) 40vw, 16vw" />
                    </figure>
                  )}
                </Link>
                <div className="stage__text">
                  <p className="stage__no" data-reveal>{s.no}</p>
                  <h2 className="h2" data-reveal="lines"><Lines lines={[<Link key="t" href={`/manufacturing/${s.slug}`}>{s.title}</Link>]} /></h2>
                  <p className="lede" data-reveal>{s.summary}</p>
                  <ul className="stage__points" data-reveal="stagger">
                    {s.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                  <Link href={`/manufacturing/${s.slug}`} className="btn btn--line btn--sm" data-reveal>
                    Explore {s.title.toLowerCase()} <Arrow />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec surface-navy" data-tone="dark" aria-labelledby="fac-h">
        <div className="wrap">
          <header className="sechead">
            <div className="sechead__main">
              <p className="eyebrow" data-reveal>In-house facility</p>
              <h2 className="h2" id="fac-h" data-reveal="lines"><Lines lines={['The plant behind', 'each stage']} /></h2>
            </div>
            <div className="sechead__side" data-reveal>
              <p className="sechead__intro">{infrastructure.production}</p>
              <Link href="/infrastructure" className="link-arrow">Infrastructure &amp; facilities <Arrow /></Link>
            </div>
          </header>
          <div data-reveal>
            <ViewerGrid className="facgrid facgrid--dark" label="Facility photographs" sizes="(max-width: 860px) 50vw, 33vw"
              items={infrastructure.photos.map(p => ({ ...p, title: p.alt }))} />
          </div>
        </div>
      </section>

      <CtaBand title={['Inspect the', 'build yourself']} body="Customers visit the works for stage inspection, vendor development and audits."
        primary={{ href: '/contact', label: 'Arrange an inspection' }} secondary={{ href: '/products', label: 'Products' }} />
    </main>
  );
}
