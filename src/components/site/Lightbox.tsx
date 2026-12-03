'use client';

// Accessible image viewer: a modal dialog with previous/next, keyboard arrows,
// Escape to close, focus returned to the opening thumbnail, and scroll locked
// (native and Lenis) while it is open.
import { useCallback, useEffect, useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { getLenis } from '@/lib/scrolling/lenis';

export interface LightItem { src: StaticImageData; alt: string; caption?: string; studio?: boolean }

export default function Lightbox({ items, index, onIndex, label = 'Image viewer' }: {
  items: LightItem[]; index: number | null; onIndex: (i: number | null) => void; label?: string;
}) {
  const dlg = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const n = items.length;

  const go = useCallback((d: number) => { if (index !== null) onIndex((index + d + n) % n); }, [index, n, onIndex]);
  const close = useCallback(() => onIndex(null), [onIndex]);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement;
    document.documentElement.classList.add('menu-open');
    getLenis()?.stop();
    dlg.current?.querySelector<HTMLElement>('.lb__close')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dlg.current) {
        const f = [...dlg.current.querySelectorAll<HTMLElement>('button')];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
      getLenis()?.start();
      opener.current?.focus();
    };
  }, [open, close, go]);

  if (index === null) return null;
  const it = items[index];
  return (
    <div className="lb" ref={dlg} role="dialog" aria-modal="true" aria-label={label} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="lb__bar">
        <p className="lb__count" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
        <button type="button" className="lb__close" onClick={close}>Close <span aria-hidden="true">✕</span></button>
      </div>
      <figure className={`lb__fig ${it.studio ? 'is-studio' : ''}`} key={index}>
        <Image src={it.src} alt={it.alt} sizes="100vw" placeholder={it.studio ? 'empty' : 'blur'} />
        {(it.caption || it.alt) && <figcaption>{it.caption ?? it.alt}</figcaption>}
      </figure>
      {n > 1 && (
        <>
          <button type="button" className="lb__nav lb__nav--prev" onClick={() => go(-1)}><span className="sr-only">Previous image</span><span aria-hidden="true">←</span></button>
          <button type="button" className="lb__nav lb__nav--next" onClick={() => go(1)}><span className="sr-only">Next image</span><span aria-hidden="true">→</span></button>
        </>
      )}
    </div>
  );
}
