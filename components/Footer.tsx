import { EnquireButton } from './EnquiryContext';
import { NAV } from '@/lib/nav';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink-deep px-4 pb-24 sm:pb-20 lg:pb-10 pt-[clamp(52px,8vw,100px)] text-ivory sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-10 sm:gap-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-serif text-[clamp(38px,7vw,96px)] leading-[0.92]">Vajra <em>Villas</em></p>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.3em] text-ivory/70">Ganapur · Hyderabad</p>
          </div>
          <EnquireButton className="flex items-center justify-center gap-3 sm:gap-[18px] border border-ivory px-6 py-4 sm:px-[26px] sm:py-[18px] text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-ivory hover:text-ink w-full sm:w-auto">
            <span>Enquire Now</span> <span className="text-lg">→</span>
          </EnquireButton>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-ink-line pt-6 sm:pt-7">
          <nav aria-label="Footer" className="flex flex-wrap gap-4 sm:gap-7 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em]">
            {NAV.map((n) => <a key={n.href} href={n.href} className="text-ivory/80 transition hover:text-white">{n.label}</a>)}
          </nav>
          <p className="text-[10px] sm:text-[11px] text-ivory/55">© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.{SITE.rera ? ` · TS RERA: ${SITE.rera}` : ''}</p>
        </div>
        <p className="max-w-[860px] text-[10px] sm:text-[11px] leading-[1.7] text-ivory/50">
          Disclaimer: This website is meant only for information purposes. It should not be considered/ claimed as an official site. This website belongs to authorized channel partner.
        </p>
      </div>
    </footer>
  );
}
