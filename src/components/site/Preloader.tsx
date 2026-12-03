'use client';

// Preloader: the letters K P R S drop into place over a photograph of the KPRS
// works, the address settles beneath them, the composition holds briefly and the
// panel lifts away. Shown once per browser session, on whichever page is opened
// first; never on client-side navigation. An inline script in the layout adds
// html.intro-seen before first paint when the session has already seen it, so
// the panel is never flashed (see .preloader in styles/chrome.css).
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { company } from '@/content/company';
import building from '@/assets/photos/building.jpg';

export const INTRO_KEY = 'kprs-intro';

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || html.classList.contains('intro-seen')) { setGone(true); return; }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    html.classList.add('intro-lock');
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* private mode */ }

    const finish = () => {
      html.classList.remove('intro-lock');
      html.classList.add('intro-seen');
      window.dispatchEvent(new Event('kprs:intro-done'));
      setGone(true);
    };

    const letters = el.querySelectorAll('.preloader__l');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      if (reduced) {
        tl.set(letters, { yPercent: 0, opacity: 1 })
          .set('.preloader__addr, .preloader__rule', { opacity: 1, scaleX: 1 })
          .to({}, { duration: .9 })
          .to(el, { opacity: 0, duration: .3 });
        return;
      }
      tl.fromTo('.preloader__bg', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0)
        .fromTo(letters,
          { yPercent: -260, rotate: () => gsap.utils.random(-14, 14), opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: .85, ease: 'bounce.out', stagger: .1 }, .15)
        .fromTo('.preloader__rule', { scaleX: 0 }, { scaleX: 1, duration: .6, ease: 'expo.out' }, 1.05)
        .fromTo('.preloader__addr', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 1.15)
        .to({}, { duration: .55 })
        .to('.preloader__mark', { yPercent: -18, opacity: 0, duration: .5, ease: 'power2.in' })
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: .8, ease: 'expo.inOut' }, '<.15');
    }, el);

    return () => { ctx.revert(); html.classList.remove('intro-lock'); };
  }, []);

  if (gone) return null;
  const a = company.address;
  return (
    <div className="preloader" ref={root} aria-hidden="true">
      {/* CSS background: the panel is display:none once the intro has been seen, so a
          responsive <Image> would be measured at zero width */}
      <div className="preloader__bg" style={{ backgroundImage: `url(${building.src})` }} />
      <div className="preloader__mark">
        <p className="preloader__word">
          {'KPRS'.split('').map((c, i) => <span key={i} className="preloader__l">{c}</span>)}
        </p>
        <span className="preloader__rule" />
        <p className="preloader__addr">
          <span>Kiran Power Rectification Services Pvt. Ltd.</span>
          <span>{a.street}, {a.locality}, {a.city}, {a.region}</span>
        </p>
      </div>
    </div>
  );
}
