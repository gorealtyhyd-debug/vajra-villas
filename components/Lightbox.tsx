'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';

export type LbItem = { t: string; src: string; white?: boolean };

export default function Lightbox({ items, index, onClose, onIndex }: { items: LbItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const touchStartX = useRef<number | null>(null);
  const step = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [index, onClose, step]);

  if (index === null) return null;
  const it = items[index];
  const multi = items.length > 1;
  const nav = 'absolute top-1/2 h-10 w-10 sm:h-[50px] sm:w-[50px] -translate-y-1/2 border border-ivory/40 bg-[rgba(15,21,24,0.65)] text-base sm:text-xl text-ivory transition hover:bg-ivory hover:text-ink flex items-center justify-center z-10 rounded-full';

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      step(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={it.t} className="fixed inset-0 z-[90] flex flex-col bg-[rgba(15,21,24,0.96)] text-ivory">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-[clamp(16px,3vw,36px)] sm:py-[18px]">
        <div className="flex items-baseline gap-2 sm:gap-[18px] min-w-0">
          <span className="font-serif text-lg sm:text-2xl truncate">{it.t}</span>
          {multi && <span className="font-num text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] text-ivory/60 shrink-0">{index + 1} / {items.length}</span>}
        </div>
        <button onClick={onClose} aria-label="Close" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 flex items-center justify-center border border-ivory/35 text-xl sm:text-[22px] transition hover:bg-ivory hover:text-ink">×</button>
      </div>
      <div
        onClick={onClose}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative min-h-0 flex-1 px-3 sm:px-[clamp(16px,6vw,96px)] pb-4 sm:pb-7"
      >
        <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          <Image src={it.src} alt={it.t} fill sizes="100vw" quality={95} className={`object-contain ${it.white ? 'bg-white p-2 rounded-xs' : ''}`} />
        </div>
        {multi && (<>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image" className={`${nav} left-2 sm:left-[clamp(8px,2vw,28px)]`}>←</button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image" className={`${nav} right-2 sm:right-[clamp(8px,2vw,28px)]`}>→</button>
        </>)}
      </div>
    </div>
  );
}
