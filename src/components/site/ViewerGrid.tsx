'use client';

// A set of thumbnails that open the shared lightbox. Layout comes from the
// className the page passes (certificates, project photographs, facilities).
import { useState } from 'react';
import Image from 'next/image';
import Lightbox, { type LightItem } from './Lightbox';

export default function ViewerGrid({ items, className, sizes, label, captions = true, tint = true }: {
  items: (LightItem & { title?: string; meta?: string })[]; className: string; sizes: string; label: string;
  captions?: boolean; tint?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className={className}>
        {items.map((it, i) => (
          <li key={i}>
            <button type="button" className="vg__item" onClick={() => setIndex(i)} aria-label={`View: ${it.caption ?? it.alt}`}>
              <span className={`vg__ph ph ${tint ? 'tint' : ''} ${it.studio ? 'studio' : ''}`}>
                <Image src={it.src} alt={it.alt} sizes={sizes} placeholder={it.studio ? 'empty' : 'blur'} />
              </span>
              {captions && (it.title || it.meta) && (
                <span className="vg__cap">
                  {it.title && <span className="vg__title">{it.title}</span>}
                  {it.meta && <span className="vg__meta">{it.meta}</span>}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={index} onIndex={setIndex} label={label} />
    </>
  );
}
