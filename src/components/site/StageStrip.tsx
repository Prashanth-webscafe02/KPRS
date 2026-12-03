'use client';

// Horizontal strip of the eight manufacturing stages. Native horizontal scrolling
// with scroll-snap (no scroll-jacking); previous/next buttons step one card;
// a progress rule follows the scroll position. Every card links to its stage page.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProcessStep } from '@/content/company';

export default function StageStrip({ stages }: { stages: ProcessStep[] }) {
  const track = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const [edge, setEdge] = useState<'start' | 'mid' | 'end'>('start');

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      const v = max > 0 ? el.scrollLeft / max : 0;
      setP(v);
      setEdge(v < .01 ? 'start' : v > .99 ? 'end' : 'mid');
    };
    on();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  const step = (d: number) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: d * (card.getBoundingClientRect().width + 20), behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="strip">
      <ol className="strip__track" ref={track} aria-label="Manufacturing stages">
        {stages.map(s => (
          <li key={s.slug}>
            <Link href={`/manufacturing/${s.slug}`} className="strip__card">
              <span className={`strip__ph ph tint ${s.cover.studio ? 'studio' : ''}`}>
                <Image src={s.cover.src} alt={s.cover.alt} sizes="(max-width: 700px) 78vw, 26vw" placeholder={s.cover.studio ? 'empty' : 'blur'} />
              </span>
              <span className="strip__no">{s.no}</span>
              <span className="strip__title h3">{s.title}</span>
              <span className="strip__sum">{s.summary}</span>
              <span className="strip__more">View stage <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="strip__ctl">
        <span className="strip__prog" aria-hidden="true"><i style={{ transform: `scaleX(${Math.max(.08, p)})` }} /></span>
        <button type="button" onClick={() => step(-1)} disabled={edge === 'start'}><span className="sr-only">Previous stages</span><span aria-hidden="true">←</span></button>
        <button type="button" onClick={() => step(1)} disabled={edge === 'end'}><span className="sr-only">Next stages</span><span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}
