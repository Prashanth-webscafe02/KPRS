// Shared presentational pieces for every page (server components).
import Image from 'next/image';
import Link from 'next/link';
import type { Photo } from '@/content/company';

export const Arrow = () => <span className="arr" aria-hidden="true">→</span>;

/** A headline split into masked lines for the "lines" reveal. Pass lines in order. */
export function Lines({ lines }: { lines: React.ReactNode[] }) {
  return <>{lines.map((l, i) => <span key={i} className="ln"><span>{l}</span></span>)}</>;
}

/** A paragraph split into words for the scrubbed "words" reveal. */
export function Words({ text }: { text: string }) {
  const parts = text.split(' ');
  return <>{parts.map((w, i) => <span key={i} className="w">{w}{i < parts.length - 1 ? ' ' : ''}</span>)}</>;
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {items.map(it => (
          <li key={it.label} aria-current={it.href ? undefined : 'page'}>
            {it.href ? <Link href={it.href}>{it.label}</Link> : it.label}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner-page opening. Title left, lede beneath; the photograph either sits to the
 * right, bleeding off the page edge (side), or opens full width beneath the text
 * and grows as the page scrolls (wide).
 */
export function PageHead({
  eyebrow, title, lede, photo, crumbs, layout = 'side', children, tone = 'paper',
}: {
  eyebrow: string; title: React.ReactNode[]; lede?: React.ReactNode; photo?: Photo;
  crumbs: { href?: string; label: string }[]; layout?: 'side' | 'wide' | 'text';
  children?: React.ReactNode; tone?: 'paper' | 'mist';
}) {
  return (
    <section className={`phead phead--${layout} ${tone === 'mist' ? 'surface-mist' : ''}`} data-tone="paper">
      <div className="wrap phead__grid">
        <div className="phead__text">
          <Crumbs items={crumbs} />
          <p className="eyebrow" data-hero>{eyebrow}</p>
          <h1 className="h1" data-hero="lines"><Lines lines={title} /></h1>
          {lede && <p className="lede" data-hero>{lede}</p>}
          {children && <div className="phead__extra" data-hero>{children}</div>}
        </div>
        {photo && layout === 'side' && (
          <figure className={`phead__photo ph ${photo.studio ? 'studio' : ''}`} data-hero="image">
            <Image src={photo.src} alt={photo.alt} preload placeholder={photo.studio ? 'empty' : 'blur'} sizes="(max-width: 860px) 100vw, 50vw" />
          </figure>
        )}
      </div>
      {photo && layout === 'wide' && (
        <div className="phead__wide">
          <figure className="ph" data-grow="inset(6% 6% 0% 6%)">
            <Image src={photo.src} alt={photo.alt} preload placeholder="blur" sizes="100vw" />
          </figure>
        </div>
      )}
    </section>
  );
}

/** Section heading: eyebrow, masked headline, optional intro and action. */
export function SecHead({ eyebrow, title, intro, action, className = '' }: {
  eyebrow: string; title: React.ReactNode[]; intro?: React.ReactNode; action?: React.ReactNode; className?: string;
}) {
  return (
    <header className={`sechead ${className}`}>
      <div className="sechead__main">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h2 className="h2" data-reveal="lines"><Lines lines={title} /></h2>
      </div>
      {(intro || action) && (
        <div className="sechead__side" data-reveal>
          {intro && <p className="muted sechead__intro">{intro}</p>}
          {action}
        </div>
      )}
    </header>
  );
}

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({ eyebrow = 'Enquiries', title, body, primary, secondary }: {
  eyebrow?: string; title: React.ReactNode[]; body?: React.ReactNode;
  primary: { href: string; label: string }; secondary?: { href: string; label: string };
}) {
  return (
    <section className="cta surface-sky" data-tone="paper">
      <div className="wrap cta__grid">
        <div>
          <p className="eyebrow" data-reveal>{eyebrow}</p>
          <h2 className="h2" data-reveal="lines"><Lines lines={title} /></h2>
        </div>
        <div className="cta__side" data-reveal>
          {body && <p className="lede">{body}</p>}
          <div className="actions">
            <Link className="btn" href={primary.href}>{primary.label} <Arrow /></Link>
            {secondary && (secondary.href.startsWith('tel:') || secondary.href.startsWith('mailto:')
              ? <a className="link-arrow" href={secondary.href}>{secondary.label} <Arrow /></a>
              : <Link className="link-arrow" href={secondary.href}>{secondary.label} <Arrow /></Link>)}
          </div>
        </div>
      </div>
    </section>
  );
}
