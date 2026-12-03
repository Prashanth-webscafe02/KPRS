'use client';

// Site-wide Lenis smooth scrolling, driven by the GSAP ticker (lib/scrolling/lenis).
// Skipped for reduced motion and on touch-first devices, where native scrolling
// is better. Resets to the top on route change and smooth-scrolls in-page anchors.
// No scroll-jacking: wheel input is only eased, never redirected.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, initLenis, scrollToTarget } from '@/lib/scrolling/lenis';

export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const stop = reduced || coarse ? () => {} : initLenis();

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('click', onClick); stop(); };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    getLenis()?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
