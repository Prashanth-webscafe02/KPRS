'use client';

// Gallery: category filter (buttons with aria-pressed), a uniform 4:3 grid with
// natural object-fit crops (studio shots shown whole and blended into the page),
// and the shared lightbox. Thumbnails are lazy-loaded.
import { useState } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';
import type { GalleryCategory, GalleryItem } from '@/content/projects';

export default function GalleryGrid({ items, categories }: {
  items: GalleryItem[]; categories: { id: GalleryCategory; label: string }[];
}) {
  const [cat, setCat] = useState<GalleryCategory | 'all'>('all');
  const [index, setIndex] = useState<number | null>(null);
  const shown = cat === 'all' ? items : items.filter(i => i.cat === cat);
  const count = (c: GalleryCategory) => items.filter(i => i.cat === c).length;

  return (
    <>
      <div className="gal__filters" role="group" aria-label="Filter photographs">
        <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All <span>{items.length}</span></button>
        {categories.map(c => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label} <span>{count(c.id)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} photographs shown</p>
      <ul className="gal__grid" key={cat}>
        {shown.map((it, i) => (
          <li key={`${cat}-${i}`} style={{ '--d': `${Math.min(i, 12) * 40}ms` } as React.CSSProperties}>
            <button type="button" className="gal__item" onClick={() => setIndex(i)}>
              <span className={`gal__ph ph tint ${it.studio ? 'studio' : ''}`}>
                <Image src={it.src} alt={it.alt} sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw" placeholder={it.studio ? 'empty' : 'blur'} />
              </span>
              <span className="gal__cap">
                <span>{it.caption ?? it.alt}</span>
                <span className="gal__view" aria-hidden="true">View ↗</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={shown} index={index} onIndex={setIndex} label="Gallery viewer" />
    </>
  );
}
