import type { Metadata } from 'next';
import Image from 'next/image';
import { installations, sitePhotos } from '@/content/projects';
import ViewerGrid from '@/components/site/ViewerGrid';
import Testimonials from '@/components/site/Testimonials';
import { CtaBand, Lines, PageHead } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Installations',
  description: 'KPRS transformers installed at site: 12.75 MVA, 33 kV at Super Chepe, Nepal; 6.3 MVA, 33 kV at SomPower, Bocado; 2.5 MVA, 11/0.433 kV at Ugar Sugar Works.',
  alternates: { canonical: '/installations' },
};

export default function InstallationsPage() {
  const [first] = installations;
  return (
    <main id="content" className="pg">
      <PageHead
        layout="wide"
        crumbs={[{ label: 'Installations' }]}
        eyebrow="Installations"
        title={['Transformers', 'at work, on site']}
        lede="KPRS transformers installed and in service, in India and abroad. Ratings and project names are as recorded by KPRS."
        photo={first.photos[0]}
      />

      <ol className="projects">
        {installations.map((p, i) => (
          <li key={p.name} className={`project ${i % 2 ? 'project--flip' : ''}`} data-tone="paper">
            <div className="wrap project__grid">
              <div className="project__text">
                <p className="index" data-reveal>Project {String(i + 1).padStart(2, '0')}</p>
                <h2 className="h2" data-reveal="lines"><Lines lines={[p.name]} /></h2>
                <dl className="kv" data-reveal="stagger">
                  <div><dt>Rating</dt><dd>{p.rating}</dd></div>
                  {p.place && <div><dt>Location</dt><dd>{p.place}</dd></div>}
                </dl>
              </div>
              <figure className="ph project__main" data-grow="inset(8% 10% 8% 10%)">
                <Image src={p.photos[0].src} alt={p.photos[0].alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 62vw" />
              </figure>
              {p.photos.length > 1 && (
                <div className="project__more" data-reveal>
                  <ViewerGrid className="stgrid stgrid--3" label={`${p.name} photographs`} sizes="(max-width: 860px) 50vw, 22vw"
                    items={p.photos.map(x => ({ ...x, caption: `${p.name} · ${p.rating}` }))} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <section className="sec sec--tight surface-navy" data-tone="dark" aria-labelledby="field-h">
        <div className="wrap">
          <p className="eyebrow" data-reveal>In the field</p>
          <h2 className="h3" id="field-h" data-reveal>Commissioning at site</h2>
          <div data-reveal>
            <ViewerGrid className="stgrid stgrid--2 stgrid--wide" label="Site photographs" sizes="(max-width: 860px) 100vw, 50vw"
              items={sitePhotos.map(x => ({ ...x, title: x.alt }))} />
          </div>
        </div>
      </section>

      {/* Testimonials sit immediately after the installations */}
      <Testimonials />

      <CtaBand title={['Planning a', 'substation?']} body="Tell us the rating, voltage ratio and site. The design team will respond."
        primary={{ href: '/contact', label: 'Send an enquiry' }} secondary={{ href: '/gallery', label: 'Gallery' }} />
    </main>
  );
}
