import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { process, stageBySlug } from '@/content/company';
import { Crumbs, CtaBand, Lines } from '@/components/site/ui';
import CoreSchematic from '@/components/site/CoreSchematic';
import ViewerGrid from '@/components/site/ViewerGrid';

export const dynamicParams = false;

export function generateStaticParams() {
  return process.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = stageBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.title} · Manufacturing stage ${s.no}`,
    description: `${s.title}, stage ${s.no} of 8 in the KPRS transformer manufacturing process. ${s.summary}`,
    alternates: { canonical: `/manufacturing/${s.slug}` },
    openGraph: { images: [{ url: s.cover.src.src, width: s.cover.src.width, height: s.cover.src.height, alt: s.cover.alt }] },
  };
}

export default async function StagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = stageBySlug(slug);
  if (!s) notFound();
  const i = process.indexOf(s);
  const prev = process[i - 1];
  const next = process[i + 1];

  return (
    <main id="content" className="pg">
      <section className="sthead" data-tone="paper">
        <div className="wrap sthead__grid">
          <div className="sthead__text">
            <Crumbs items={[{ href: '/manufacturing', label: 'Manufacturing process' }, { label: s.title }]} />
            <p className="sthead__no" data-hero aria-hidden="true">{s.no}</p>
            <p className="eyebrow" data-hero>Stage {s.no} of {String(process.length).padStart(2, '0')}</p>
            <h1 className="h1" data-hero="lines"><Lines lines={[s.title]} /></h1>
            <p className="lede" data-hero>{s.summary}</p>
          </div>
          <figure className={`sthead__photo ph ${s.cover.studio ? 'studio' : ''}`} data-hero="image">
            <Image src={s.cover.src} alt={s.cover.alt} preload placeholder={s.cover.studio ? 'empty' : 'blur'} sizes="(max-width: 860px) 100vw, 55vw" />
          </figure>
        </div>
        <nav className="wrap stdots" aria-label="All stages">
          <ol>
            {process.map(x => (
              <li key={x.slug}>
                <Link href={`/manufacturing/${x.slug}`} aria-current={x.slug === s.slug ? 'page' : undefined}>
                  <span>{x.no}</span><span className="stdots__t">{x.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>The process</p>
            <ul className="stage__points stage__points--col" data-reveal="stagger">
              {s.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="prose prose--lg" data-reveal="stagger">
            {s.body.map(p => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      {s.slug === 'core-assembly' && (
        <section className="sec sec--tight surface-white" data-tone="paper" aria-label="Core schematic">
          <div className="wrap"><CoreSchematic /></div>
        </section>
      )}

      <section className="sec sec--tight surface-mist" data-tone="paper" aria-labelledby="ph-h">
        <div className="wrap">
          <header className="sechead">
            <div className="sechead__main">
              <p className="eyebrow" data-reveal>From the shop floor</p>
              <h2 className="h3" id="ph-h" data-reveal>{s.photos.length} photograph{s.photos.length > 1 ? 's' : ''} of this stage</h2>
            </div>
          </header>
          <div data-reveal>
            <ViewerGrid className={`stgrid stgrid--${Math.min(s.photos.length, 3)}`} label={`${s.title} photographs`}
              sizes="(max-width: 860px) 100vw, 50vw" items={s.photos.map(p => ({ ...p, title: p.alt }))} />
          </div>
        </div>
      </section>

      <nav className="stnext" aria-label="Previous and next stage" data-tone="dark">
        {prev ? (
          <Link href={`/manufacturing/${prev.slug}`} className="stnext__a stnext__a--prev">
            <span className="ph"><Image src={prev.cover.src} alt="" sizes="50vw" placeholder={prev.cover.studio ? 'empty' : 'blur'} /></span>
            <span className="stnext__lbl">← Previous · {prev.no}</span>
            <span className="stnext__t">{prev.title}</span>
          </Link>
        ) : (
          <Link href="/manufacturing" className="stnext__a stnext__a--prev stnext__a--plain">
            <span className="stnext__lbl">← Overview</span>
            <span className="stnext__t">All eight stages</span>
          </Link>
        )}
        {next ? (
          <Link href={`/manufacturing/${next.slug}`} className="stnext__a stnext__a--next">
            <span className="ph"><Image src={next.cover.src} alt="" sizes="50vw" placeholder={next.cover.studio ? 'empty' : 'blur'} /></span>
            <span className="stnext__lbl">Next · {next.no} →</span>
            <span className="stnext__t">{next.title}</span>
          </Link>
        ) : (
          <Link href="/installations" className="stnext__a stnext__a--next stnext__a--plain">
            <span className="stnext__lbl">Then →</span>
            <span className="stnext__t">Installation at site</span>
          </Link>
        )}
      </nav>

      <CtaBand title={['Questions about', 'how it is built?']} body="Talk to the KPRS design team about construction, testing or inspection."
        primary={{ href: '/contact', label: 'Contact the works' }} secondary={{ href: '/manufacturing', label: 'All stages' }} />
    </main>
  );
}

