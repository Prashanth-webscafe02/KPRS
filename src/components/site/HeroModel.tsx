'use client';

// The 3D transformer in the homepage hero. Desktop only (min-width 861px):
// phones keep the shop-floor photograph, which is also what shows while the
// model loads and if WebGL is unavailable. three.js is imported only after the
// page is idle, so it never competes with the first paint or the preloader.
// The photograph always stays: on desktop the model stands in front of it (see
// the hero rules in styles/sections.css). When the first frame is ready the
// parent .hero__media gets data-model="ready" and the model fades in; if WebGL
// or the chunk fails it gets data-model="none" and the photo-only layout returns.
import { useEffect, useRef } from 'react';

type Hero = { play: () => void; dispose: () => void };

export default function HeroModel() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const media = el?.closest<HTMLElement>('.hero__media');
    if (!el || !media) return;
    if (!window.matchMedia('(min-width: 861px)').matches) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = window.matchMedia('(pointer: fine)').matches;
    let cancelled = false;
    let hero: Hero | null = null;
    let canvas: HTMLCanvasElement | null = null;

    const introDone = () => document.documentElement.classList.contains('intro-seen');
    const onIntro = () => hero?.play();

    const load = () => import('@/three/homeHero').then(({ createHomeHero }) => {
      if (cancelled) return;
      canvas = document.createElement('canvas');
      canvas.className = 'hero__canvas';
      canvas.setAttribute('aria-hidden', 'true');
      el.appendChild(canvas);
      try {
        hero = createHomeHero({
          canvas, reduced, pointer,
          onReady: () => {
            if (cancelled) return;
            media.dataset.model = 'ready';
            if (introDone()) hero?.play();
          },
        });
      } catch {
        // no WebGL: the photograph-only layout returns
        canvas.remove(); canvas = null;
        media.dataset.model = 'none';
      }
    }, () => { if (!cancelled) media.dataset.model = 'none'; });

    window.addEventListener('kprs:intro-done', onIntro);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idle = w.requestIdleCallback ? w.requestIdleCallback(load, { timeout: 1200 }) : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle); else clearTimeout(idle);
      window.removeEventListener('kprs:intro-done', onIntro);
      hero?.dispose(); hero = null;
      canvas?.remove();
      delete media.dataset.model;
    };
  }, []);

  return <div ref={wrap} className="hero__model" aria-hidden="true" />;
}
