'use client';

// Homepage assembly section. On desktop with motion allowed, a sticky stage
// holds an illustrative 3D transformer that comes apart and goes back together
// as the steps scroll past (progress from one scrubbed ScrollTrigger; nothing is
// pinned, so the page scrolls normally). three.js is imported only when the
// section is within a screen of the viewport.
//
// Phones, reduced motion and browsers without WebGL get the same steps, each
// with a KPRS shop-floor photograph instead of the model. The layout for each
// case is decided by CSS media queries, so the server HTML already has it and
// nothing shifts; the .is-static class covers a WebGL failure on desktop.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AssemblyStep } from '@/content/assembly';

type Scene = { setProgress: (p: number) => void; dispose: () => void };
type Status = 'idle' | 'ready' | 'static';

export default function AssemblyExplorer({ steps }: { steps: AssemblyStep[] }) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current, wrap = view.current, leaders = svg.current;
    if (!el || !wrap || !leaders) return;
    const mq = window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches) return;

    gsap.registerPlugin(ScrollTrigger);
    let cancelled = false;
    let scene: Scene | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let progress = 0;
    const list = el.querySelector<HTMLElement>('.asm__steps')!;
    const items = [...list.children] as HTMLElement[];

    // one scrubbed trigger: 0 with the first step centred, 1 with the last
    const st = ScrollTrigger.create({
      trigger: list,
      start: () => `top+=${items[0].offsetHeight / 2} center`,
      end: () => `bottom-=${items[items.length - 1].offsetHeight / 2} center`,
      invalidateOnRefresh: true,
      onUpdate: self => {
        progress = self.progress;
        scene?.setProgress(progress);
        setActive(Math.round(progress * (steps.length - 1)));
      },
    });

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('@/three/assemblyScene').then(({ createAssemblyScene }) => {
        if (cancelled) return;
        canvas = document.createElement('canvas');
        canvas.className = 'asm__canvas';
        wrap.prepend(canvas);
        try {
          scene = createAssemblyScene({
            canvas,
            labels: [...wrap.querySelectorAll<HTMLElement>('.asm__label')],
            leaders,
            reduced: false,
            onReady: () => { if (!cancelled) setStatus('ready'); },
          });
          scene.setProgress(progress);
        } catch {
          canvas.remove(); canvas = null;
          setStatus('static');
        }
      }, () => { if (!cancelled) setStatus('static'); });
    }, { rootMargin: '100% 0px' });
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      st.kill();
      scene?.dispose(); scene = null;
      canvas?.remove();
    };
  }, [steps.length]);

  return (
    <div ref={root} className={`asm__grid wrap is-${status}`}>
      <ol className="asm__steps">
        {steps.map((s, i) => (
          <li key={s.no} className={`asm__step ${i === active ? 'is-active' : ''}`}>
            <div className="asm__text">
              <span className="asm__no">{s.no}<i>/ {String(steps.length).padStart(2, '0')}</i></span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.body}</p>
              {s.link && <Link href={s.link.href} className="link-arrow">{s.link.label} <span className="arr" aria-hidden="true">→</span></Link>}
            </div>
            <figure className="asm__photo ph">
              <Image src={s.photo.src} alt={s.photo.alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 40vw" />
            </figure>
          </li>
        ))}
      </ol>

      <div className="asm__stage" aria-hidden="true">
        <div ref={view} className="asm__view">
          <svg ref={svg} className="asm__leaders" />
          {steps.flatMap((s, i) => s.labels.map(l => (
            <span key={`${i}-${l.anchor}`} className="asm__label" data-step={i} data-anchor={l.anchor}>{l.text}</span>
          )))}
        </div>
        <div className="asm__meta">
          <span className="asm__ticks">
            {steps.map((s, i) => <i key={s.no} className={i === active ? 'is-on' : ''} />)}
          </span>
          <span><b>Illustrative model</b> · not to scale</span>
        </div>
        {status === 'idle' && <p className="asm__loading">Loading model…</p>}
      </div>
    </div>
  );
}
