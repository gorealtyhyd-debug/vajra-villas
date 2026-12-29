'use client';
import Image from 'next/image';
import { useState } from 'react';
import { VILLAS, inr, type Facing } from '@/lib/data';
import { useEnquiry } from './EnquiryContext';
import Lightbox, { type LbItem } from './Lightbox';
import SectionLabel from './SectionLabel';

export default function Residences() {
  const [si, setSi] = useState(0);
  const [fac, setFac] = useState<Facing>('E');
  const [lb, setLb] = useState<{ items: LbItem[]; i: number } | null>(null);
  const { open } = useEnquiry();

  const T = VILLAS[si];
  const facing: Facing = T[fac] ? fac : 'E';
  const V = T[facing]!;
  const fName = facing === 'E' ? 'East' : 'West';
  const planItems: LbItem[] = V.plans.map((p) => ({ t: `${T.size} Sq. Yds · ${fName} · ${p.label} Plan`, src: p.src, white: true }));
  const specs = [
    ['Plot size', `${V.plot} (${V.plotMetric})`],
    ['Total slab area', `${inr(V.bua)} Sft`],
    ['Ground · First · Second', `${inr(V.slabs.ground)} · ${inr(V.slabs.first)} · ${inr(V.slabs.second)} Sft`],
    ['Configuration', '4 BHK · G + 2 · Lift & Home Theatre'],
    ['Outdoor & parking', '2-Car Parking · Deck · Landscape Terrace'],
  ];

  return (
    <section id="residences" aria-labelledby="res-title" className="scroll-mt-[70px] bg-ivory px-4 py-[clamp(64px,9vw,140px)] sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-8 sm:gap-11">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-7">
          <div className="flex max-w-[640px] flex-col gap-3 sm:gap-[22px]">
            <SectionLabel>Residences</SectionLabel>
            <h2 id="res-title" className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.04]">Two plot sizes. <em>One standard.</em></h2>
          </div>
          <div role="tablist" aria-label="Facing" className="flex w-full sm:w-auto border border-ink">
            {(['E', 'W'] as Facing[]).map((k) => {
              const has = !!T[k]; const a = facing === k;
              return (
                <button key={k} role="tab" aria-selected={a} disabled={!has} onClick={() => setFac(k)}
                  className={`flex-1 sm:flex-initial text-center px-3.5 sm:px-5 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] transition disabled:cursor-not-allowed disabled:opacity-35 ${a ? 'bg-ink text-ivory' : 'text-ink'}`}>
                  {k === 'E' ? 'East Facing' : 'West Facing'}
                </button>
              );
            })}
          </div>
        </div>

        <div role="tablist" aria-label="Plot size" className="grid grid-cols-2 border-y border-line">
          {VILLAS.map((t, i) => (
            <button key={t.size} role="tab" aria-selected={i === si} onClick={() => { setSi(i); if (!t[fac]) setFac('E'); }}
              className={`flex flex-col items-start gap-0.5 sm:gap-1 p-3 sm:px-[18px] sm:py-[20px] text-left transition ${i === si ? 'bg-ink text-ivory' : 'text-ink hover:bg-sand'}`}>
              <span className="font-num text-2xl sm:text-4xl font-light tracking-tight leading-none">{t.size}</span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] opacity-75">Sq. Yds · {t.count} Villas</span>
            </button>
          ))}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 xl:gap-12">
          {/* Left Column: Villa elevation render */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E4DED3] shadow-sm lg:aspect-[4/3]">
              <button
                type="button"
                onClick={() => setLb({ items: [{ t: `${T.size} Sq. Yds · ${fName} Facing`, src: V.render }, ...planItems], i: 0 })}
                className="group relative block h-full w-full cursor-zoom-in text-left"
                aria-label={`Enlarge ${T.size} sq. yds ${fName} facing villa render`}
              >
                <Image
                  src={V.render}
                  alt={`${T.size} sq. yds ${fName.toLowerCase()} facing villa at Vajra Villas, Ganapur`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  quality={90}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-xs bg-paper/95 px-3 py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-ink shadow-sm">
                  <span className="font-num">{T.size}</span> Sq. Yds · {fName}
                </span>
                <span className="absolute right-3 top-3 sm:right-4 sm:top-4 flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <span>Zoom</span> ↗
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Specifications, Floor Plans & Action CTA */}
          <div className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:col-span-5">
            <div className="flex flex-col gap-1 sm:gap-2">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-muted">{fName} Facing Villa</p>
              <h3 className="font-serif text-[clamp(32px,4vw,52px)] font-normal leading-none"><span className="font-num font-light">{T.size}</span> <em className="text-[0.5em]">Sq. Yds</em></h3>
            </div>
            <dl className="flex flex-col border-t border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-line py-2.5 sm:py-3.5 text-xs sm:text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-num font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-muted">Floor Plans</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {V.plans.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setLb({ items: planItems, i })}
                    className="group flex cursor-zoom-in flex-col gap-1.5 border border-line bg-white p-1.5 sm:p-2 text-left transition hover:-translate-y-0.5 hover:border-ink rounded-sm"
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#F7F5F0]">
                      <Image
                        src={p.src}
                        alt={`${T.size} sq. yds ${fName.toLowerCase()} facing ${p.label.toLowerCase()} plan`}
                        fill
                        sizes="(min-width: 1024px) 15vw, 30vw"
                        className="object-contain p-1"
                      />
                    </span>
                    <span className="truncate text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ink">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => open(T.size)}
              className="flex items-center justify-between bg-ink px-4 py-3.5 sm:px-[22px] sm:py-[18px] text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-accent rounded-sm"
            >
              <span>Enquire for this villa</span>
              <span className="text-base sm:text-lg">→</span>
            </button>
            <p className="text-[10px] sm:text-[11px] text-muted leading-relaxed">*Slab areas per architectural feasibility plans for Vajra Villas, Ganapur. Contact us for launch pricing &amp; availability.</p>
          </div>
        </div>
      </div>
      <Lightbox items={lb?.items ?? []} index={lb ? lb.i : null} onClose={() => setLb(null)} onIndex={(i) => setLb((s) => (s ? { ...s, i } : s))} />
    </section>
  );
}
