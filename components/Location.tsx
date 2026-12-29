import { SITE, mapEmbedUrl, mapLinkUrl } from '@/lib/site';
import SectionLabel from './SectionLabel';

export default function Location() {
  return (
    <section id="location" aria-labelledby="loc-title" className="scroll-mt-[70px] bg-sand px-4 py-[clamp(64px,9vw,140px)] sm:px-[clamp(20px,4vw,56px)]">
      <div className="mx-auto flex max-w-site flex-col gap-8 sm:gap-11">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-7">
          <div className="flex flex-col gap-3 sm:gap-[22px]">
            <SectionLabel>Location</SectionLabel>
            <h2 id="loc-title" className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.04]">Ganapur, <em>Hyderabad.</em></h2>
          </div>
          <a
            href={mapLinkUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-full border border-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-ivory w-full sm:w-auto"
          >
            <span>Get Directions</span> <span className="text-base">↗</span>
          </a>
        </div>
        <div className="relative h-[clamp(300px,45vh,520px)] w-full overflow-hidden rounded-sm bg-[#DCD5C8] shadow-[0_20px_60px_rgba(31,42,46,0.1)]">
          <iframe
            title="Vajra Villas location map — Ganapur, Hyderabad"
            src={mapEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
