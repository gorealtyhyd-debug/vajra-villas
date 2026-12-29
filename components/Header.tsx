'use client';
import { useEffect, useState } from 'react';
import { useEnquiry } from './EnquiryContext';
import Logo from './Logo';
import { NAV } from '@/lib/nav';
import { SITE } from '@/lib/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { open } = useEnquiry();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (menu) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [menu]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 backdrop-blur-md transition-all duration-500 sm:gap-6 sm:px-[clamp(20px,4vw,56px)] ${
          scrolled
            ? 'border-b border-ink/10 bg-ivory/95 py-3 text-ink shadow-sm'
            : 'border-b border-white/15 bg-gradient-to-b from-[rgba(12,18,21,0.85)] to-[rgba(12,18,21,0.5)] py-4 text-white sm:py-6 [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
        }`}
      >
        <a href="#top" aria-label="Vajra Villas — home" className="shrink-0">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden gap-[clamp(18px,2.2vw,34px)] text-xs font-medium uppercase tracking-[0.16em] xl:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="opacity-90 transition hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            onClick={() => open()}
            className={`flex items-center gap-2 whitespace-nowrap border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition hover:-translate-y-px hover:shadow-lg sm:px-[22px] sm:py-[13px] sm:text-xs ${
              scrolled ? 'border-ink bg-ink text-ivory' : 'border-ivory bg-ivory text-ink'
            } [text-shadow:none]`}
          >
            <span className="xs:inline">Enquire</span>
            <span className="hidden sm:inline">Now</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2463B]" />
          </button>
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 border transition sm:h-11 sm:w-11 xl:hidden ${
              scrolled ? 'border-ink/30 text-ink' : 'border-white/45 text-white'
            }`}
          >
            <span className="h-[1.5px] w-[18px] bg-current" />
            <span className="h-[1.5px] w-[18px] bg-current" />
          </button>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-[clamp(20px,5vw,28px)] text-ivory">
          <div className="flex items-center justify-between">
            <Logo size="sm" />
            <button
              onClick={() => setMenu(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center border border-ivory/35 text-2xl transition hover:border-ivory"
            >
              ×
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex flex-col border-t border-ink-line sm:mt-10">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="flex items-center justify-between border-b border-ink-line py-4 font-serif text-[clamp(24px,6vw,32px)] text-ivory transition hover:text-accent-coral sm:py-5"
              >
                {n.label}
                <span className="text-base opacity-60">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3 sm:mt-auto">
            <button
              onClick={() => {
                setMenu(false);
                open();
              }}
              className="h-12 w-full rounded-full bg-ivory text-xs font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-accent hover:text-ivory sm:h-14"
            >
              Enquire Now
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${SITE.phone}`}
                className="flex h-11 items-center justify-center border border-ivory/25 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/90 transition hover:border-ivory"
              >
                Call Sales
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi, I would like to know more about Vajra Villas at Ganapur.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center border border-emerald-500/40 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400 transition hover:border-emerald-400"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
