import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductModel from '@/components/site/ProductModel';
import ViewerGrid from '@/components/site/ViewerGrid';
import { Arrow, Crumbs, CtaBand, Lines } from '@/components/site/ui';
import { productBySlug, products } from '@/content/company';
import { productPhotos } from '@/content/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name} by KPRS, Bangalore. ${p.lede} ${p.headline.map(([k, v]) => `${k}: ${v}`).join('; ')}.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { images: [(og => ({ url: og.src, width: og.width, height: og.height, alt: p.photo.alt }))(p.photo.og ?? p.photo.src)] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const related = products.filter(x => x.slug !== p.slug);
  const photos = productPhotos[p.slug] ?? [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `KPRS ${p.name}`,
    description: p.body.join(' '),
    brand: { '@type': 'Brand', name: 'KPRS' },
    manufacturer: { '@type': 'Organization', name: 'Kiran Power Rectification Services Pvt. Ltd.' },
    additionalProperty: p.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
  };

  return (
    <main id="content" className="pg">
      <section className="pdh" data-tone="paper">
        <div className="wrap pdh__grid">
          <div className="pdh__text">
            <Crumbs items={[{ href: '/products', label: 'Products' }, { label: p.name }]} />
            <p className="eyebrow" data-hero>{p.index} / 0{products.length} · Product</p>
            <h1 className="h1" data-hero="lines"><Lines lines={p.name.split(' ').length > 2 ? [p.name.split(' ').slice(0, -1).join(' '), p.name.split(' ').slice(-1)[0]] : [p.name]} /></h1>
            <p className="lede" data-hero>{p.lede}</p>
            <div className="actions" data-hero>
              <Link href={`/contact?product=${p.slug}`} className="btn">Request a quotation <Arrow /></Link>
              <a href="#specifications" className="link-arrow">Specifications <span className="arr" aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="pdh__photo ph studio" data-hero="image">
            <Image src={p.photo.src} alt={p.photo.alt} preload sizes="(max-width: 860px) 100vw, 50vw" />
          </figure>
        </div>
        <div className="wrap">
          <dl className="facts facts--3" data-hero>
            {p.headline.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><span className="facts__n facts__n--sm">{v}</span></dd></div>)}
          </dl>
        </div>
      </section>

      <section className="sec" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Applications</p>
            <ul className="stage__points stage__points--col" data-reveal="stagger">{p.applications.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="prose prose--lg" data-reveal="stagger">
            {p.body.map((b, i) => <p key={i}>{b}</p>)}
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="sec sec--tight surface-mist" data-tone="paper" aria-label={`${p.name} photographs`}>
          <div className="wrap" data-reveal>
            <ViewerGrid className="stgrid stgrid--3" label={`${p.name} photographs`} sizes="(max-width: 860px) 100vw, 33vw"
              items={photos.map(x => ({ ...x, title: x.alt }))} />
          </div>
        </section>
      )}

      {p.model && <ProductModel name={p.name} parts={p.model.parts} photo={p.photo} />}

      <section className="sec" id="specifications" data-tone="paper" aria-labelledby="spec-h">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>Technical data</p>
            <h2 id="spec-h" className="h2" data-reveal>Specifications</h2>
            <p className="muted" data-reveal>As published by KPRS. Final ratings are confirmed against your enquiry.</p>
            {p.note && <p className="note" data-reveal>{p.note}</p>}
          </div>
          <table className="spec" data-reveal>
            <caption className="sr-only">{p.name}: technical specifications</caption>
            <tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="sec surface-navy" data-tone="dark" aria-labelledby="eng-h">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Engineering notes</p>
          <h2 id="eng-h" className="h2 sr-only">Engineering notes</h2>
          <ol className="eng" data-reveal="stagger">
            {p.engineering.map((e, i) => (
              <li key={e.title}><span className="index">{String(i + 1).padStart(2, '0')}</span><h3 className="h3">{e.title}</h3><p>{e.body}</p></li>
            ))}
          </ol>
          <p className="eng__more" data-reveal>
            How the core, windings and tank are built: <Link href="/manufacturing">the manufacturing process</Link>. How every unit is tested: <Link href="/standards">standards &amp; testing</Link>.
          </p>
        </div>
      </section>

      {p.accessories && (
        <section className="sec" data-tone="paper" aria-labelledby="acc-h">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Fittings</p>
            <h2 id="acc-h" className="h2" data-reveal>Fittings &amp; accessories</h2>
            <div className="lists2 lists2--top">
              <div data-reveal><h3 className="h4">Standard</h3><ul className="ticks">{p.accessories.standard.map(a => <li key={a}>{a}</li>)}</ul></div>
              <div data-reveal><h3 className="h4">Optional</h3><ul className="ticks">{p.accessories.optional.map(a => <li key={a}>{a}</li>)}</ul></div>
            </div>
          </div>
        </section>
      )}

      <section className="sec sec--tight surface-mist" data-tone="paper" aria-labelledby="rel-h">
        <div className="wrap">
          <p className="eyebrow" id="rel-h" data-reveal>Other families</p>
          <ul className="related" data-reveal="stagger">
            {related.map(r => (
              <li key={r.slug}>
                <Link href={`/products/${r.slug}`}>
                  <span className="related__ph ph studio"><Image src={r.photo.src} alt="" sizes="(max-width: 860px) 80vw, 28vw" /></span>
                  <span className="index">{r.index}</span>
                  <span className="h3">{r.name}</span>
                  <span className="muted">{r.headline[0][1]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={['Enquire about', p.name.toLowerCase()]} body="Send the rating, voltage ratio and site conditions. The design team will reply."
        primary={{ href: `/contact?product=${p.slug}`, label: 'Request a quotation' }} secondary={{ href: '/services', label: 'Service & repair' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
