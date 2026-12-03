import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { products, services, special } from '@/content/company';
import { media as m } from '@/content/projects';
import { Arrow, CtaBand, Lines, PageHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Products',
  description: 'KPRS transformers: power transformers 5–50 MVA up to 132 kV, furnace duty 63–2 500 kVA, dry type 63–2 000 kVA class F/H, and BIS-licensed, star-rated distribution transformers.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <main id="content" className="pg">
      <PageHead
        layout="text"
        crumbs={[{ label: 'Products' }]}
        eyebrow="Product portfolio"
        title={['Four transformer', 'families']}
        lede="KPRS manufactures transformers of the 11, 33 and 132 kV classes. Products for other applications, such as furnace, isolation and motor starting, are manufactured to customer specification."
      />

      <ol className="plist">
        {products.map((p, i) => (
          <li key={p.slug} id={p.slug} className={`pitem ${i % 2 ? 'pitem--flip surface-mist' : ''}`} data-tone="paper">
            <div className="wrap pitem__grid">
              <Link href={`/products/${p.slug}`} className="pitem__media" tabIndex={-1} aria-hidden="true">
                <figure className="ph studio pitem__ph" data-reveal="image">
                  <Image src={p.photo.src} alt="" sizes="(max-width: 860px) 90vw, 46vw" />
                </figure>
              </Link>
              <div className="pitem__text">
                <p className="eyebrow" data-reveal>{p.index} / 0{products.length}</p>
                <h2 className="h2" data-reveal="lines"><Lines lines={[<Link key="n" href={`/products/${p.slug}`}>{p.name}</Link>]} /></h2>
                <p className="lede" data-reveal>{p.lede}</p>
                <dl className="kv" data-reveal="stagger">
                  {p.headline.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <div className="actions" data-reveal>
                  <Link href={`/products/${p.slug}`} className="btn">Specifications <Arrow /></Link>
                  <Link href={`/contact?product=${p.slug}`} className="link-arrow">Enquire <Arrow /></Link>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="sec surface-navy special" id="special" data-tone="dark">
        <figure className="special__bg ph" aria-hidden="true"><Image src={m.ccaOltc} alt="" sizes="100vw" placeholder="blur" /></figure>
        <div className="wrap special__in">
          <p className="eyebrow" data-reveal>Special applications</p>
          <h2 className="h2" data-reveal="lines"><Lines lines={['Isolation, motor', 'starting and more']} /></h2>
          <p className="lede" data-reveal>{special}</p>
          <Link href="/contact?product=special" className="btn btn--light" data-reveal>Describe the duty <Arrow /></Link>
        </div>
      </section>

      <section className="sec" id="services" data-tone="paper">
        <div className="wrap split">
          <div className="split__aside">
            <p className="eyebrow" data-reveal>After sales</p>
            <h2 className="h2" data-reveal="lines"><Lines lines={['Service, repair', 'and maintenance']} /></h2>
          </div>
          <div>
            <p className="lede" data-reveal>{services.intro}</p>
            <ul className="kv kv--list" data-reveal="stagger">
              {services.items.map(s => <li key={s.title}><strong>{s.title}</strong><span>{s.body}</span></li>)}
            </ul>
            <Link href="/services" className="link-arrow" data-reveal>Services <Arrow /></Link>
          </div>
        </div>
      </section>

      <CtaBand title={['Send the rating,', 'the ratio and', 'the site']} body="The design team replies with a proposal built around your duty."
        primary={{ href: '/contact', label: 'Send an enquiry' }} secondary={{ href: '/manufacturing', label: 'How we build' }} />
    </main>
  );
}
