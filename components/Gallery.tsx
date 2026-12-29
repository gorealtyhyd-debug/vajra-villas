'use client';
import Image from 'next/image';
import { useState } from 'react';
import { GALLERY } from '@/lib/data';
import Lightbox from './Lightbox';
import SectionLabel from './SectionLabel';

export default function Gallery() {
  const [i, setI] = useState<number | null>(null);
  return (
    <section id="gallery" aria-labelledby="gal-title" className="scroll-mt-[70px] bg-ivory px-4 py-[clamp(64px,9vw,140px)] sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-8 sm:gap-11">
        <div className="flex flex-col gap-3 sm:gap-[22px]">
          <SectionLabel>Gallery</SectionLabel>
          <h2 id="gal-title" className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.04]">A glimpse of <em>Vajra.</em></h2>
        </div>
        <div className="grid auto-rows-[200px] sm:auto-rows-[230px] md:auto-rows-[250px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-3.5 [grid-auto-flow:dense]">
          {GALLERY.map((g, n) => (
            <button key={g.src + n} onClick={() => setI(n)}
              className={`group relative cursor-zoom-in overflow-hidden rounded-sm bg-[#E4DED3] ${g.col === 2 ? 'sm:col-span-2' : ''} ${g.row === 2 ? 'sm:row-span-2' : ''}`}>
              <Image src={g.src} alt={`${g.t} — Vajra Villas, Ganapur, Hyderabad`} fill sizes="(min-width:1024px) 50vw, 100vw" quality={85}
                className="object-cover transition-transform duration-[1.1s] group-hover:scale-105" />
              <span className="absolute bottom-3 left-3 sm:bottom-3.5 sm:left-3.5 bg-paper/90 px-2.5 py-1 sm:px-3 sm:py-[7px] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-ink">{g.t}</span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox items={GALLERY} index={i} onClose={() => setI(null)} onIndex={setI} />
    </section>
  );
}
