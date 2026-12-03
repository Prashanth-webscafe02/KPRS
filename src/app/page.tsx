import Image from 'next/image';
import Link from 'next/link';
import { about, company, infrastructure, process, products } from '@/content/company';
import { certificates, credentials, installations, media as m, sitePhotos, YEARS } from '@/content/projects';
import { Arrow, Lines, SecHead, Words } from '@/components/site/ui';
import StageStrip from '@/components/site/StageStrip';
import ProductSwitcher from '@/components/site/ProductSwitcher';
import { ClientMarquee } from '@/components/site/ClientLogos';
import Testimonials from '@/components/site/Testimonials';
import AssemblyExplorer from '@/components/site/AssemblyExplorer';
import { assemblySteps } from '@/content/assembly';
import { badgeGroups, discomApproval, isShown, showPendingCredentials } from '@/content/badges';
import CredentialBadges from '@/components/site/CredentialBadges';

// Homepage. Sections, in order: opening, company overview, about, experience and
// certifications, manufacturing capabilities, process preview, infrastructure,
// products, clients, installations, testimonials, contact.
// The hero is carried by one genuine KPRS photograph and a trust bar of verified
// certifications (content/projects.ts). The assembly section (between
// capabilities and the process preview) shows the illustrative 3D transformer
// on desktop, with photographs on phones, with reduced motion and without WebGL.
// HeroModel.tsx (the hero 3D model) and the earlier 3D homepage components are
// kept in the repository, unused: the generic model is not a KPRS product.

const OVERVIEW =
  'Established in 1992, KPRS is committed to product and process improvement through continuous learning, dedication to quality and fostering innovativeness.';

export default function Home() {
  const certs = [certificates[0], certificates[1], certificates[6]];
  const [lead, ...restSites] = installations;
  return (
    <main id="content" className="home">
      {/* ------------------------------------------------ opening */}
      <section className="hero surface-navy" data-tone="dark" aria-labelledby="hero-h">
        {/* One genuine photograph carries the hero: the HV side of a KPRS core
            coil assembly on the shop floor, feathered into the navy surface. */}
        <figure className="hero__photo" data-hero="image">
          <Image src={m.ccaHv} alt="Core coil assembly of a KPRS power transformer, HV side, on the shop floor at Bommasandra" preload placeholder="blur" sizes="(max-width: 860px) 100vw, 64vw" />
          <figcaption className="hero__caption">Core coil assembly, HV side · KPRS works, Bommasandra</figcaption>
        </figure>

        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="eyebrow" data-hero>Transformer manufacturers · Bangalore</p>
            <h1 id="hero-h" className="display" data-hero="lines">
              <Lines lines={['Transformers,', 'engineered and', 'built in-house', <em key="y" className="hl">since 1992.</em>]} />
            </h1>
            <p className="lede hero__lede" data-hero>
              Kiran Power Rectification Services designs, manufactures, tests and services power, distribution, dry type and furnace duty transformers, in the 11, 33 and 132 kV classes, from its works at Bommasandra, Bangalore.
            </p>
            <div className="actions" data-hero>
              <Link href="/products" className="btn btn--light">Explore products <Arrow /></Link>
              <Link href="/manufacturing" className="link-arrow">How we build them <Arrow /></Link>
            </div>
          </div>
        </div>

        <div className="wrap hero__foot" data-hero>
          <div className="trust">
            <p className="trust__years">
              <span className="trust__num">{YEARS}</span>
              <span className="trust__unit">years of manufacturing</span>
            </p>
            <ul className="trust__list" aria-label="Certification, licence and approvals">
              {credentials.filter(c => isShown(c.status)).map(c => (
                <li key={c.k} data-pending={c.status === 'pending' ? '' : undefined}><strong>{c.k}</strong><span>{c.v}</span></li>
              ))}
            </ul>
            <Link href="/certifications" className="trust__link">Certificates <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 1 company overview */}
      <section className="sec overview" data-tone="paper" aria-labelledby="ov-h">
        <div className="wrap">
          <p className="eyebrow" data-reveal id="ov-h">Company overview</p>
          <p className="overview__statement" data-reveal="words"><Words text={OVERVIEW} /></p>
          <dl className="facts" data-reveal="stagger">
            <div><dt>Established</dt><dd><span className="facts__n">1992</span></dd></div>
            <div><dt>Voltage classes</dt><dd><span className="facts__n">11 · 33 · 132</span><span className="facts__u">kV</span></dd></div>
            <div><dt>Power transformers</dt><dd><span className="facts__n">50</span><span className="facts__u">MVA, built &amp; tested</span></dd></div>
            <div><dt>Routine testing</dt><dd><span className="facts__n">100</span><span className="facts__u">% to IS 2026 / IS 1180</span></dd></div>
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------ 2 about */}
      <section className="about-home surface-mist" data-tone="paper" aria-labelledby="ab-h">
        <figure className="about-home__photo ph" data-grow="inset(0% 22% 0% 0%)">
          <Image src={m.building} alt="The KPRS works building, Kiran Power Rectification Services Pvt. Ltd." placeholder="blur" sizes="(max-width: 860px) 100vw, 62vw" />
        </figure>
        <div className="about-home__card">
          <p className="eyebrow" data-reveal>About the company</p>
          <h2 className="h2" id="ab-h" data-reveal="lines"><Lines lines={['Built to serve', 'the power sector']} /></h2>
          <div className="prose" data-reveal>
            <p>{about.paragraphs[0]}</p>
            <p className="muted">{about.promoter}</p>
          </div>
          <Link href="/about" className="link-arrow" data-reveal>About KPRS <Arrow /></Link>
        </div>
      </section>

      {/* ------------------------------------------------ 3 experience & certifications */}
      <section className="sec exp surface-navy" data-tone="dark" aria-labelledby="exp-h">
        <div className="wrap exp__grid">
          <div className="exp__years">
            <p className="eyebrow" data-reveal>Experience &amp; certification</p>
            <p className="exp__num" aria-hidden="true"><span data-count={YEARS}>{YEARS}</span></p>
            <h2 className="h2" id="exp-h" data-reveal="lines"><Lines lines={[`${YEARS} years of`, 'certified manufacture']} /></h2>
            {isShown(badgeGroups[0].status) && (
              <p className="muted exp__note" data-reveal>
                KPRS offers ISI-licensed, star-rated transformers certified by the Bureau of Energy Efficiency and approved to BIS standards, for utilities, industrial customers and multi-storey buildings.
              </p>
            )}
            <Link href="/certifications" className="link-arrow" data-reveal>View the certificates <Arrow /></Link>
          </div>
          <div className="exp__docs" aria-label="Certificate scans">
            {certs.map((c, i) => (
              <figure key={i} className="exp__doc" data-parallax={[6, -4, 10][i]}>
                <Image src={c.img} alt={c.title} sizes="(max-width: 860px) 40vw, 18vw" placeholder="blur" />
                <figcaption>{c.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="wrap">
          <CredentialBadges groups={badgeGroups.filter(g => isShown(g.status))} discom={discomApproval} review={showPendingCredentials} />
        </div>
      </section>

      {/* ------------------------------------------------ 4 manufacturing capabilities */}
      <section className="sec caps" data-tone="paper" aria-labelledby="caps-h">
        <div className="wrap">
          <SecHead eyebrow="Manufacturing capabilities" title={['Design, production', 'and testing under', 'one roof']}
            intro="Every assembly and sub-assembly is produced in-house and checked by stage inspection." />
        </div>
        <figure className="caps__wide ph" data-grow="inset(10% 18% 10% 18%)">
          <Image src={m.windingBay} alt="HV and LV winding machines in the KPRS winding bay" placeholder="blur" sizes="100vw" />
        </figure>
        <div className="wrap">
          <ol className="caps__cols" data-reveal="stagger">
            <li>
              <span className="index">01</span>
              <h3 className="h3">In-house design &amp; engineering</h3>
              <p>{infrastructure.design}</p>
            </li>
            <li>
              <span className="index">02</span>
              <h3 className="h3">Production</h3>
              <p>{infrastructure.production}</p>
            </li>
            <li>
              <span className="index">03</span>
              <h3 className="h3">Testing</h3>
              <p>Every transformer is routine-tested to IS 2026 and IS 1180 on HV test transformers of 70 kV and 170 kV, and leaves with its test report and certificate.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ 4b inside the transformer (3D) */}
      <section className="sec asm surface-white" data-tone="paper" aria-labelledby="asm-h">
        <div className="wrap">
          <header className="sechead">
            <div className="sechead__main">
              <p className="eyebrow" data-reveal>Inside a power transformer</p>
              <h2 className="h2" id="asm-h" data-reveal="lines"><Lines lines={['Taken apart,', 'and put back together']} /></h2>
            </div>
            <div className="sechead__side" data-reveal>
              <p className="muted sechead__intro">Tank, core and windings, layer by layer, as each is built in the KPRS works. The model is an illustration of a typical oil-immersed power transformer, not a particular KPRS unit.</p>
            </div>
          </header>
        </div>
        <AssemblyExplorer steps={assemblySteps} />
      </section>

      {/* ------------------------------------------------ 5 process preview */}
      <section className="sec process-prev surface-mist" data-tone="paper" aria-labelledby="pp-h">
        <div className="wrap">
          <SecHead eyebrow="Manufacturing process" title={['Eight stages,', 'from core to dispatch']}
            intro="Follow a KPRS transformer across the shop floor. Open any stage for the detail and photographs."
            action={<Link href="/manufacturing" className="link-arrow">The full process <Arrow /></Link>} />
        </div>
        <div className="wrap wrap--bleed-r" data-reveal>
          <StageStrip stages={process} />
        </div>
      </section>

      {/* ------------------------------------------------ 6 infrastructure & facilities */}
      <section className="sec infra-home" data-tone="paper" aria-labelledby="inf-h">
        <div className="wrap infra-home__grid">
          <div className="infra-home__text">
            <p className="eyebrow" data-reveal>Infrastructure &amp; in-house facilities</p>
            <h2 className="h2" id="inf-h" data-reveal="lines"><Lines lines={['A works equipped', 'for the whole job']} /></h2>
            <p className="muted" data-reveal>{infrastructure.location}. Plant and machinery on the floor today:</p>
            <ol className="machinery" data-reveal="stagger">
              {infrastructure.machinery.map((x, i) => <li key={x}><span className="index">{String(i + 1).padStart(2, '0')}</span>{x}</li>)}
            </ol>
            <Link href="/infrastructure" className="link-arrow" data-reveal>Infrastructure &amp; facilities <Arrow /></Link>
          </div>
          <div className="infra-home__mosaic">
            <figure className="ph tint m1" data-reveal="image"><Image src={m.ovenDoor} alt="Vacuum drying oven on the shop floor" placeholder="blur" sizes="(max-width: 860px) 100vw, 34vw" /></figure>
            <figure className="ph tint m2" data-reveal="image"><Image src={m.testDesk} alt="Test control desk" placeholder="blur" sizes="(max-width: 860px) 50vw, 20vw" /></figure>
            <figure className="ph tint m3" data-reveal="image"><Image src={m.painting} alt="Painting booth" placeholder="blur" sizes="(max-width: 860px) 50vw, 20vw" /></figure>
            <figure className="ph tint m4" data-reveal="image"><Image src={m.coilStore} alt="Tap-changer racks and a finished winding" placeholder="blur" sizes="(max-width: 860px) 100vw, 34vw" /></figure>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 7 products */}
      <section className="sec products-home surface-white" data-tone="paper" aria-labelledby="pr-h">
        <div className="wrap">
          <SecHead eyebrow="Product portfolio" title={['Four families,', 'built to specification']}
            intro="Other applications, isolation and motor starting among them, are manufactured to customer specification."
            action={<Link href="/products" className="link-arrow">All products <Arrow /></Link>} />
          <div data-reveal><ProductSwitcher products={products} /></div>
        </div>
      </section>

      {/* ------------------------------------------------ 8 clients */}
      <section className="sec clients-home surface-sky" data-tone="paper" aria-labelledby="cl-h">
        <div className="wrap">
          <SecHead eyebrow="Clients" title={['Supplying utilities,', 'industry and institutions']}
            intro="Electricity supply companies, water boards, manufacturers, hospitals and developers across Karnataka and beyond."
            action={<Link href="/clients" className="link-arrow">All clients <Arrow /></Link>} />
        </div>
        <ClientMarquee />
      </section>

      {/* ------------------------------------------------ 9 installations */}
      <section className="inst-home surface-navy" data-tone="dark" aria-labelledby="in-h">
        <figure className="inst-home__hero ph fade-b">
          <div className="inst-home__img" data-parallax="7">
            <Image src={lead.photos[0].src} alt={lead.photos[0].alt} placeholder="blur" sizes="100vw" />
          </div>
        </figure>
        <div className="wrap inst-home__over">
          <p className="eyebrow" data-reveal>Installations</p>
          <h2 className="h2" id="in-h" data-reveal="lines"><Lines lines={['Installed at home', 'and abroad']} /></h2>
          <p className="inst-home__lead" data-reveal>
            <span className="mono">{lead.rating}</span> {lead.name}{lead.place && `, ${lead.place}`}
          </p>
        </div>
        <div className="wrap">
          <ul className="inst-home__list" data-reveal="stagger">
            {restSites.map(s => (
              <li key={s.name}>
                <figure className="ph tint"><Image src={s.photos[0].src} alt={s.photos[0].alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 30vw" /></figure>
                <p className="inst-home__name">{s.name}{s.place && <span>, {s.place}</span>}</p>
                <p className="mono inst-home__rating">{s.rating}</p>
              </li>
            ))}
            <li>
              <figure className="ph tint"><Image src={sitePhotos[0].src} alt={sitePhotos[0].alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 30vw" /></figure>
              <p className="inst-home__name">Commissioning at site</p>
              <p className="mono inst-home__rating">KPRS field team</p>
            </li>
          </ul>
          <Link href="/installations" className="link-arrow inst-home__more" data-reveal>All installations <Arrow /></Link>
        </div>
      </section>

      {/* ------------------------------------------------ 10 testimonials (after installations) */}
      <Testimonials />

      {/* ------------------------------------------------ 11 contact */}
      <section className="sec contact-home" data-tone="paper" aria-labelledby="ct-h">
        <div className="wrap contact-home__grid">
          <div>
            <p className="eyebrow" data-reveal>Enquiries</p>
            <h2 className="display contact-home__h" id="ct-h" data-reveal="lines"><Lines lines={['Tell us what', 'the transformer', 'has to do.']} /></h2>
          </div>
          <div className="contact-home__side" data-reveal="stagger">
            <p className="lede">Rating, voltage ratio, vector group, cooling and site conditions: send what you have, and the design team will take it from there.</p>
            <div className="actions">
              <Link href="/contact" className="btn">Send an enquiry <Arrow /></Link>
              <Link href="/services" className="btn btn--line">Service &amp; repair</Link>
            </div>
            <dl className="contact-home__dl">
              <div><dt>Works</dt><dd>{company.address.street}, {company.address.locality}, {company.address.city}</dd></div>
              <div><dt>Telephone</dt><dd>{company.phones.map((p, i) => <span key={p.href}>{i > 0 && ' · '}<a href={p.href}>{p.label}</a></span>)}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
