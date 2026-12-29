'use client';
import Image from 'next/image';
import { useState } from 'react';
import { MATRIX, TOTAL_VILLAS, inr } from '@/lib/data';
import Lightbox from './Lightbox';
import SectionLabel from './SectionLabel';

export default function MasterPlan() {
  const [open, setOpen] = useState(false);
  const cols = 'grid min-w-[520px] grid-cols-[0.75fr_1.1fr_0.7fr_0.95fr_0.85fr_0.9fr] gap-1 px-3.5 sm:px-5';
  return (
    <section id="masterplan" aria-labelledby="mp-title" className="scroll-mt-[70px] bg-sand px-4 py-[clamp(64px,9vw,140px)] sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-8 sm:gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-7">
          <div className="flex max-w-[680px] flex-col gap-3 sm:gap-[22px]">
            <SectionLabel>Master Plan</SectionLabel>
            <h2 id="mp-title" className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.04]">50+ acres, <em>thoughtfully laid.</em></h2>
          </div>
          <p className="max-w-[420px] text-sm sm:text-[15px] leading-[1.7] text-slate">339 villas across 50+ acres with dual grand entries leading onto a 60&apos; wide central boulevard and 40&apos; internal avenues — anchored by Club House 1 with an overhead connecting bridge and Stepped Club House 2 within the central green.</p>
        </div>
        <div className="grid items-start gap-6 sm:gap-[clamp(24px,3vw,40px)] lg:grid-cols-2">
          <button onClick={() => setOpen(true)} className="group relative cursor-zoom-in rounded-sm bg-white p-2.5 sm:p-4 shadow-[0_20px_60px_rgba(31,42,46,0.08)] transition-shadow hover:shadow-[0_26px_70px_rgba(31,42,46,0.16)]" aria-label="Expand master plan">
            <Image src="/assets/images/master-plan.jpg" alt="Vajra Villas master plan — 50+ acres, 339 villa plots in 267 and 300 sq. yds, dual clubhouses and open spaces, Ganapur" width={2560} height={1830} sizes="(min-width:1024px) 50vw, 100vw" quality={90} className="h-auto w-full rounded-xs transition-transform duration-700 group-hover:scale-[1.01]" />
            <span className="absolute bottom-4 right-4 sm:bottom-7 sm:right-7 bg-ink px-3 py-1.5 sm:px-3.5 sm:py-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-ivory">Click to expand</span>
          </button>
          <div className="min-w-0 overflow-hidden rounded-sm bg-ivory shadow-sm">
            <div className="flex items-center justify-between border-b border-[#DDD6CA] px-4 py-2.5 text-[11px] text-muted sm:hidden">
              <span className="font-medium text-ink">Plot Matrix</span>
              <span className="text-accent flex items-center gap-1 font-semibold">Swipe table →</span>
            </div>
            <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
              <table className="w-full text-xs sm:text-[13px]">
                <caption className="sr-only">Vajra Villas plot matrix with floor-wise slab areas and total built-up area</caption>
                <thead>
                  <tr className={`${cols} bg-ink py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory`}>
                    <th>Facing</th><th>Plot (ft)</th><th>Sq. Yds</th><th>GF / FF</th><th>2nd Floor</th><th className="text-right">Total Sft</th>
                  </tr>
                </thead>
                <tbody className="font-num tabular-nums">
                  {MATRIX.map((m, i) => (
                    <tr key={i} className={`${cols} border-b border-[#DDD6CA] py-2.5 sm:py-3 transition-colors hover:bg-paper`}>
                      <td className="font-sans text-muted">{m.label}</td><td>{m.plot}</td><td className="font-semibold text-ink">{m.sqyd}</td><td>{inr(m.groundFirst)}</td>
                      <td className="text-muted">{inr(m.second)}</td><td className="text-right font-semibold text-ink">{inr(m.bua)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between px-4 sm:px-5 py-3 sm:py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] border-t border-[#DDD6CA]">
              <span>Total villas</span><span className="font-num font-semibold text-sm">{TOTAL_VILLAS}</span>
            </div>
            <p className="px-4 sm:px-5 pb-4 text-[10px] sm:text-[11px] text-muted leading-relaxed">178 villas of 267 Sq. Yds · 161 villas of 300 Sq. Yds · Dual Entries, 60&apos; &amp; 40&apos; Wide Roads, Club House 1 &amp; Stepped Club House 2.</p>
          </div>
        </div>
      </div>
      <Lightbox items={[{ t: 'Vajra Villas — Master Plan', src: '/assets/images/master-plan.jpg', white: true }]} index={open ? 0 : null} onClose={() => setOpen(false)} onIndex={() => {}} />
    </section>
  );
}
