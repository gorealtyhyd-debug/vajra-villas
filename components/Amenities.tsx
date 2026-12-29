'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { AMENITIES, CLUB_SLIDES } from '@/lib/data';
import SectionLabel from './SectionLabel';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Amenities() {
  const [i, setI] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const go = (d: number) => setI((x) => (x + d + CLUB_SLIDES.length) % CLUB_SLIDES.length);
  const s = CLUB_SLIDES[i];
  const arrow = 'absolute top-1/2 h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 rounded-full border border-ivory/50 bg-[rgba(15,22,25,0.45)] text-base sm:text-lg text-ivory backdrop-blur transition hover:bg-ivory hover:text-ink flex items-center justify-center z-10';

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      go(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section id="amenities" aria-labelledby="am-title" className="scroll-mt-[70px] bg-ink px-4 py-[clamp(64px,9vw,130px)] text-ivory sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-6 sm:gap-7">
        <div className="flex flex-col gap-3 sm:gap-[18px]">
          <SectionLabel tone="dark">Amenities</SectionLabel>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="am-title" className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.04]">A clubhouse life, <em>inside the gates.</em></h2>
            <p aria-live="polite" className="text-xs sm:text-[13px] tracking-[0.18em] text-ivory/60"><span className="font-num font-semibold text-ivory">{pad(i + 1)}</span> / <span className="font-num">{pad(CLUB_SLIDES.length)}</span></p>
          </div>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-[4/5] min-h-[350px] w-full overflow-hidden rounded-sm bg-ink-soft sm:aspect-[4/3] sm:min-h-[400px] lg:aspect-[16/8]"
        >
          {CLUB_SLIDES.map((x, n) => (
            <Image key={x.src} src={x.src} alt={`${x.t} — Vajra Villas clubhouse`} fill sizes="(min-width:1280px) 1280px, 100vw" quality={90} loading={n === 0 ? 'eager' : 'lazy'}
              className={`object-cover transition-[opacity,transform] [transition-duration:0.9s,6s] ${n === i ? 'scale-[1.04] opacity-100' : 'scale-100 opacity-0'}`} />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,22,25,0.72)_0%,rgba(15,22,25,0.25)_45%,rgba(15,22,25,0)_70%),linear-gradient(0deg,rgba(15,22,25,0.75)_0%,rgba(15,22,25,0)_55%)]" />
          <button onClick={() => go(-1)} aria-label="Previous amenity" className={`${arrow} left-3 sm:left-[clamp(12px,2vw,24px)]`}>←</button>
          <button onClick={() => go(1)} aria-label="Next amenity" className={`${arrow} right-3 sm:right-[clamp(12px,2vw,24px)]`}>→</button>
          <div className="absolute bottom-4 left-4 right-14 sm:bottom-[clamp(24px,4vw,48px)] sm:left-[clamp(20px,4vw,48px)] sm:right-[clamp(20px,4vw,48px)] flex max-w-[560px] flex-col items-start gap-2 sm:gap-3.5">
            <span className="border border-ivory/55 bg-[rgba(15,22,25,0.4)] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] sm:px-3 sm:py-[7px] sm:text-[10px] sm:tracking-[0.22em]">{s.tag}</span>
            <h3 className="font-serif text-[clamp(28px,4.4vw,56px)] font-normal leading-none">{s.t}</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-ivory/90 [text-wrap:pretty] line-clamp-3 sm:line-clamp-none">{s.d}</p>
          </div>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto [-webkit-overflow-scrolling:touch] sm:grid sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))] sm:gap-2.5">
          {CLUB_SLIDES.map((x, n) => (
            <button key={x.src} onClick={() => setI(n)} aria-label={x.t} aria-current={n === i}
              className={`relative aspect-[16/10] w-[96px] sm:w-auto flex-none overflow-hidden border-2 bg-ink-soft transition rounded-xs ${n === i ? 'border-ivory opacity-100' : 'border-transparent opacity-55 hover:opacity-100'}`}>
              <Image src={x.src} alt="" fill sizes="140px" className="object-cover" />
            </button>
          ))}
        </div>

        <ul aria-label="Clubhouse amenities" className="flex flex-wrap gap-2 sm:gap-2.5 border-t border-ink-line pt-4 sm:pt-[22px]">
          {AMENITIES.map((a) => (
            <li key={a} className="rounded-full border border-ivory/30 px-3 py-1.5 sm:px-4 sm:py-[9px] text-[11px] sm:text-xs tracking-[0.04em] text-ivory/90 transition hover:border-ivory hover:bg-ivory hover:text-ink">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
