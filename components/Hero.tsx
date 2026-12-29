'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const SLIDES = [
  { src: '/assets/images/villas/villa-267-east.jpg', alt: 'Vajra Villas 267 sq. yds G+2 luxury villas with landscaped frontage, Ganapur' },
  { src: '/assets/images/clubhouse/clubhouse-front.jpg', alt: 'Vajra Villas signature clubhouse exterior' },
  { src: '/assets/images/villas/villa-300-east.jpg', alt: '300 sq. yds east facing villa at Vajra Villas, Ganapur' },
];
const STATS = [
  ['50+', 'Acres'], ['339', 'Villas'], ['267 & 300', 'Sq. Yds plots'], ['4,200 – 4,875', 'Sft built-up'], ['2', 'Clubhouses'],
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [kb, setKb] = useState(false);
  useEffect(() => {
    const k = setTimeout(() => setKb(true), 60);
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500);
    return () => { clearTimeout(k); clearInterval(t); };
  }, []);

  return (
    <section id="top" aria-label="Vajra Villas" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white">
      {SLIDES.map((s, n) => (
        <Image key={s.src} src={s.src} alt={s.alt} fill priority={n === 0} sizes="100vw" quality={90}
          className={`object-cover transition-[opacity,transform] [transition-duration:1.6s,8s] ease-linear ${n === i ? 'opacity-100' : 'opacity-0'} ${n === i && kb ? 'scale-[1.08]' : 'scale-100'}`} />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,22,25,0.55)_0%,rgba(15,22,25,0.05)_32%,rgba(15,22,25,0.15)_55%,rgba(15,22,25,0.82)_100%)]" />

      <div className="absolute inset-x-4 bottom-[90px] flex max-w-[900px] flex-col gap-3 sm:inset-x-[clamp(20px,4vw,56px)] sm:bottom-[clamp(120px,16vh,180px)] sm:gap-[18px]">
        <p className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-white/95 sm:gap-3.5 sm:text-[11px] sm:tracking-[0.34em]">
          <span className="h-px w-8 bg-accent-coral sm:w-11" />Luxury Villas · Ganapur, Hyderabad
        </p>
        <h1 className="font-serif text-[clamp(38px,7.8vw,116px)] font-normal leading-[0.95] tracking-[-0.01em]">
          Vajra <em>Villas</em>
        </h1>
        <p className="max-w-[540px] text-[clamp(14px,1.2vw,17px)] leading-relaxed text-white/90 [text-wrap:pretty]">
          339 independent G+2 luxury villas across 50+ acres by Vajra Builders &amp; Developers at Ganapur, Hyderabad — with private elevators, home theatres, and twin signature clubhouses.
        </p>
      </div>

      <div className="absolute bottom-[96px] right-[clamp(20px,4vw,56px)] hidden gap-2.5 sm:bottom-[clamp(120px,16vh,180px)] sm:flex">
        {SLIDES.map((_, n) => (
          <button key={n} aria-label={`Show slide ${n + 1}`} onClick={() => setI(n)}
            className={`h-0.5 transition-all duration-500 ${n === i ? 'w-11 bg-white' : 'w-[18px] bg-white/45'}`} />
        ))}
      </div>

      <dl className="no-scrollbar absolute inset-x-0 bottom-0 flex overflow-x-auto border-t border-white/20 bg-[rgba(15,22,25,0.4)] backdrop-blur-md [-webkit-overflow-scrolling:touch]">
        {STATS.map(([v, k]) => (
          <div key={k} className="flex flex-none flex-col-reverse gap-0.5 whitespace-nowrap border-r border-white/15 px-3.5 py-2.5 sm:flex-1 sm:gap-1 sm:px-[clamp(16px,2.5vw,36px)] sm:py-4">
            <dt className="text-[9px] uppercase tracking-[0.18em] text-white/75 sm:text-[10px] sm:tracking-[0.24em]">{k}</dt>
            <dd className="font-num text-[clamp(20px,2vw,30px)] font-medium tracking-tight leading-none text-white">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
