'use client';

// Page motion: one GSAP context per page, reverted on route change.
// Elements opt in with attributes:
//   data-reveal            fade and rise
//   data-reveal="lines"    each .ln > span rises out of its mask (headlines)
//   data-reveal="image"    the frame is uncovered upward and the picture settles from a zoom
//   data-reveal="stagger"  direct children arrive one after another
//   data-reveal="words"    .w words brighten as the paragraph scrolls through (scrubbed)
//   data-count="34"        the number counts up once when it comes into view
//   data-grow              the frame opens from an inset clip to full size while scrolling
//   data-parallax="n"      drifts by n % of its height across the viewport
//   data-hero              hero items: play in sequence once the preloader has lifted
// Desktop gets the scrubbed effects; phones get the reveals only; reduced motion
// gets final states. Also sets the section tone the header reads.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initTone } from '@/lib/animations/tone';

export default function PageMotion() {
  const path = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const main = document.querySelector('main');
    if (!main) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const untone = initTone(main);
    const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, main);
    let onIntro: (() => void) | null = null;
    let introTimer = 0;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const all = q('[data-reveal], [data-hero]');
      if (reduced) {
        gsap.set(all, { opacity: 1 });
        q('[data-count]').forEach(el => { el.textContent = el.dataset.count ?? ''; });
        return;
      }

      // hero sequence
      const hero = q('[data-hero]');
      if (hero.length) {
        const tl = gsap.timeline({ paused: true });
        hero.forEach((el, i) => {
          const at = i * .1;
          gsap.set(el, { opacity: 1 });
          if (el.dataset.hero === 'lines') tl.fromTo(el.querySelectorAll('.ln > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: .08, ease: 'expo.out' }, at);
          else if (el.dataset.hero === 'image') {
            tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, at);
            const img = el.querySelector('img');
            if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, at + .2);
          } else tl.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, at + .3);
        });
        if (document.documentElement.classList.contains('intro-lock')) {
          onIntro = () => tl.play();
          window.addEventListener('kprs:intro-done', onIntro, { once: true });
          // the preloader lifts during its last .8s: start underneath it
          introTimer = window.setTimeout(() => tl.play(), 2600);
        } else tl.play();
      }

      q('[data-reveal]').forEach(el => {
        const st = { trigger: el, start: 'top 88%', once: true };
        gsap.set(el, { opacity: 1 });
        switch (el.dataset.reveal) {
          case 'lines':
            gsap.fromTo(el.querySelectorAll('.ln > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: .08, ease: 'expo.out', scrollTrigger: st });
            break;
          case 'image': {
            const img = el.querySelector('img');
            gsap.fromTo(el, { clipPath: 'inset(16% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', scrollTrigger: st });
            if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: st });
            break;
          }
          case 'stagger':
            gsap.fromTo(el.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .9, stagger: .07, ease: 'power3.out', scrollTrigger: st });
            break;
          case 'words':
            gsap.fromTo(el.querySelectorAll('.w'), { opacity: .16 }, { opacity: 1, stagger: .5, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
            break;
          default:
            gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: st });
        }
      });

      q('[data-count]').forEach(el => {
        const to = +(el.dataset.count || 0);
        const o = { v: 0 };
        gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
      });

      // scrubbed depth effects: desktop and tablets only
      mm.add('(min-width: 861px)', () => {
        q('[data-grow]').forEach(el => {
          const img = el.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 18%', scrub: .5 } });
          tl.fromTo(el, { clipPath: el.dataset.grow || 'inset(9% 16% 9% 16%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0);
          if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none' }, 0);
        });
        q('[data-parallax]').forEach(el => {
          const n = +(el.dataset.parallax || 8);
          gsap.fromTo(el, { yPercent: -n }, { yPercent: n, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });
    }, main);

    // images that finish loading can move triggers further down the page
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    const t = window.setTimeout(onLoad, 700);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(introTimer);
      mm.revert();
      window.removeEventListener('load', onLoad);
      if (onIntro) window.removeEventListener('kprs:intro-done', onIntro);
      ctx.revert();
      untone();
    };
  }, [path]);

  return null;
}
