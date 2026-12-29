import Image from 'next/image';
import SectionLabel from './SectionLabel';

const STATS = [['G+2', 'Villas with private lift'], ["60' & 40'", 'Wide internal roads'], ['2', 'Clubhouses & sky bridge'], ['20+', 'Clubhouse amenities']];

export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="scroll-mt-[70px] bg-ivory px-4 py-[clamp(64px,9vw,140px)] sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto grid max-w-site items-start gap-8 sm:gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
        <div className="flex flex-col gap-4 sm:gap-[26px]">
          <SectionLabel>Overview</SectionLabel>
          <h2 id="overview-title" className="font-serif text-[clamp(32px,4.8vw,64px)] font-normal leading-[1.06] tracking-[-0.01em] [text-wrap:balance]">
            Quiet streets. Premium plots. A home that rises on three levels.
          </h2>
        </div>
        <div className="flex flex-col gap-7 sm:gap-9 lg:pt-10">
          <p className="text-[15px] sm:text-[17px] leading-[1.8] text-slate [text-wrap:pretty]">
            Vajra Villas by Vajra Builders &amp; Developers is an exclusive gated community of 339 independent G+2 triplex luxury villas spread across 50+ acres at Ganapur, Hyderabad. Planned with dual grand entries along a 60-foot central boulevard, 40-foot tree-lined avenues, and two dedicated clubhouses—including an overhead connecting bridge and a stepped central-park clubhouse—every residence offers a private passenger elevator, dedicated home theatre, landscaped terraces, and Vastu-compliant 267 and 300 sq. yd plots in east and west facings.
          </p>
          <dl className="grid grid-cols-2 border-t border-line">
            {STATS.map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse gap-1 border-b border-line py-4 sm:py-6 pr-2">
                <dt className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-muted">{k}</dt>
                <dd className="font-num text-[clamp(28px,5vw,42px)] font-light tracking-tight leading-none text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mx-auto mt-10 grid max-w-site gap-3 sm:mt-[clamp(60px,8vw,110px)] sm:gap-[clamp(10px,1.4vw,16px)] sm:grid-cols-[1.6fr_1fr]">
        <div className="group relative aspect-[16/10] overflow-hidden rounded-sm">
          <Image src="/assets/images/villas/villa-300-west.jpg" alt="300 sq. yds west facing villa elevation, Vajra Villas" fill sizes="(min-width:640px) 60vw, 100vw" quality={90} className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-2 sm:gap-[clamp(10px,1.4vw,16px)] aspect-[2/1] sm:aspect-auto">
          <div className="group relative overflow-hidden rounded-sm"><Image src="/assets/images/clubhouse/clubhouse-front.jpg" alt="Vajra Villas clubhouse" fill sizes="(min-width:640px) 38vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" /></div>
          <div className="group relative overflow-hidden rounded-sm"><Image src="/assets/images/clubhouse/swimming-pool.jpg" alt="Vajra Villas clubhouse swimming pool" fill sizes="(min-width:640px) 38vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" /></div>
        </div>
      </div>
    </section>
  );
}
