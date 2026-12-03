'use client';

// Site header: logo, grouped primary navigation (Company, Products, Manufacturing,
// Projects, plus Services), a contact CTA, and a full-screen mobile menu.
// Desktop groups open on hover, focus or click; Escape and outside clicks close
// them. The mobile menu traps focus, locks scroll (native and Lenis) and closes
// on Escape and on navigation. Colours follow the section under the header
// (body[data-tone], set by PageMotion) while the header is transparent.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { company, navGroups, navSingles } from '@/content/company';
import { serviceDesk } from '@/content/projects';
import { getLenis } from '@/lib/scrolling/lenis';
import logo from '@/assets/brand/kprs-logo-mark-clear.png';
import logoDark from '@/assets/brand/kprs-logo-mark-dark.png';

const within = (path: string, href: string) => path === href || path.startsWith(href + '/');
const groupActive = (path: string, links: { href: string }[]) => links.some(l => within(path, l.href));

export default function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);  // desktop group
  const [menu, setMenu] = useState(false);                 // mobile menu
  const [mob, setMob] = useState<number | null>(null);     // mobile group
  const nav = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  // close everything on navigation (state adjusted during render, keyed on path)
  const [last, setLast] = useState(path);
  if (path !== last) { setLast(path); setOpen(null); setMenu(false); setMob(null); }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);

  // desktop: Escape and outside pointer close the open group
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const btn = nav.current?.querySelectorAll<HTMLButtonElement>('.hdr__trigger')[open];
      setOpen(null); btn?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);

  // mobile: lock scroll, trap focus, Escape closes
  useEffect(() => {
    if (!menu) return;
    const root = document.documentElement;
    root.classList.add('menu-open');
    getLenis()?.stop();
    panel.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenu(false); burger.current?.focus(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);
      const all = burger.current ? [burger.current, ...f] : f;
      const i = all.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); all[all.length - 1].focus(); }
      else if (!e.shiftKey && i === all.length - 1) { e.preventDefault(); all[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { root.classList.remove('menu-open'); getLenis()?.start(); document.removeEventListener('keydown', onKey); };
  }, [menu]);

  const onGroupBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  };

  return (
    <header className="hdr" data-scrolled={scrolled || undefined} data-menu={menu || undefined} data-open={open !== null || undefined}>
      <div className="hdr__bar">
        <Link href="/" className="hdr__logo" aria-label="KPRS Transformers, home">
          <Image src={logo} alt="" preload unoptimized width={150} height={44} className="hdr__logo-light" />
          <Image src={logoDark} alt="" unoptimized width={150} height={44} className="hdr__logo-dark" />
        </Link>

        <nav className="hdr__nav" aria-label="Primary" ref={nav}>
          <ul className="hdr__list">
            {navGroups.map((g, i) => (
              <li key={g.label} className="hdr__group" data-open={open === i || undefined}
                onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)} onBlur={onGroupBlur}>
                <button type="button" className="hdr__trigger" aria-expanded={open === i} aria-controls={`hdr-g${i}`}
                  data-active={groupActive(path, g.links) || undefined}
                  onClick={e => setOpen(o => (o === i && e.detail === 0 ? null : i))}>
                  {g.label}
                  <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
                </button>
                <div className="hdr__panel" id={`hdr-g${i}`} data-cols={g.links.length > 6 ? 2 : 1}>
                  <ul>
                    {g.links.map(l => (
                      <li key={l.href}>
                        <Link href={l.href} aria-current={path === l.href ? 'page' : undefined}>
                          <span className="hdr__pl">{l.label}</span>
                          {l.note && <span className="hdr__pn">{l.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {g.label === 'Products' && (
                    <Link href="/products" className="hdr__all">All products <span aria-hidden="true">→</span></Link>
                  )}
                </div>
              </li>
            ))}
            {navSingles.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="hdr__link" aria-current={path === l.href ? 'page' : undefined}
                  data-active={within(path, l.href) || undefined}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact" className="hdr__cta" aria-current={path === '/contact' ? 'page' : undefined}>
          Contact <span aria-hidden="true">→</span>
        </Link>

        <button ref={burger} type="button" className="hdr__burger" aria-expanded={menu} aria-controls="mobile-menu"
          onClick={() => setMenu(v => !v)}>
          <span className="sr-only">{menu ? 'Close menu' : 'Open menu'}</span>
          <i aria-hidden="true" /><i aria-hidden="true" />
        </button>
      </div>

      <div className="mnav" id="mobile-menu" ref={panel} hidden={!menu} role="dialog" aria-modal="true" aria-label="Site menu">
        <ul className="mnav__list">
          <li style={{ '--i': 0 } as React.CSSProperties}>
            <Link href="/" className="mnav__top" aria-current={path === '/' ? 'page' : undefined}>Home</Link>
          </li>
          {navGroups.map((g, i) => (
            <li key={g.label} style={{ '--i': i + 1 } as React.CSSProperties} data-open={mob === i || undefined}>
              <button type="button" className="mnav__top" aria-expanded={mob === i} aria-controls={`mnav-g${i}`}
                onClick={() => setMob(v => (v === i ? null : i))}>
                {g.label}
                <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h12M7 1v12" /></svg>
              </button>
              <ul className="mnav__sub" id={`mnav-g${i}`} hidden={mob !== i}>
                {g.links.map(l => (
                  <li key={l.href}><Link href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link></li>
                ))}
              </ul>
            </li>
          ))}
          {navSingles.map((l, n) => (
            <li key={l.href} style={{ '--i': navGroups.length + 1 + n } as React.CSSProperties}>
              <Link href={l.href} className="mnav__top" aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link>
            </li>
          ))}
          <li style={{ '--i': navGroups.length + 2 } as React.CSSProperties}>
            <Link href="/contact" className="mnav__top" aria-current={path === '/contact' ? 'page' : undefined}>Contact</Link>
          </li>
        </ul>
        <div className="mnav__foot">
          <a href={company.phones[1].href}>Sales {company.phones[1].label}</a>
          <a href={serviceDesk.phones[0].href}>Service {serviceDesk.phones[0].label}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </header>
  );
}
