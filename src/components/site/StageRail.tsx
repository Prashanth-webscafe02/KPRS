'use client';

// Sticky index of the manufacturing stages. Highlights the stage in view
// (IntersectionObserver, no scroll listeners) and jumps to a stage on click.
import { useEffect, useState } from 'react';

export default function StageRail({ stages }: { stages: { slug: string; no: string; title: string }[] }) {
  const [active, setActive] = useState(stages[0]?.slug);

  useEffect(() => {
    const els = stages.map(s => document.getElementById(`stage-${s.slug}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.replace('stage-', '')); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [stages]);

  const i = Math.max(0, stages.findIndex(s => s.slug === active));
  return (
    <nav className="rail" aria-label="Manufacturing stages">
      <p className="rail__count" aria-hidden="true"><span>{stages[i]?.no}</span> / {String(stages.length).padStart(2, '0')}</p>
      <ol>
        {stages.map(s => (
          <li key={s.slug}>
            <a href={`#stage-${s.slug}`} aria-current={s.slug === active ? 'step' : undefined}>
              <span className="rail__no">{s.no}</span>{s.title}
            </a>
          </li>
        ))}
      </ol>
      <span className="rail__prog" aria-hidden="true"><i style={{ transform: `scaleY(${(i + 1) / stages.length})` }} /></span>
    </nav>
  );
}
