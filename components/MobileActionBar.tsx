'use client';
import { useEnquiry } from './EnquiryContext';
import { SITE } from '@/lib/site';

export default function MobileActionBar() {
  const { open } = useEnquiry();

  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-ink/15 bg-ivory/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_24px_rgba(15,22,25,0.08)] pb-[max(8px,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={`tel:${SITE.phone}`}
          aria-label="Call sales team"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-ink/20 bg-paper py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition active:scale-95"
        >
          <svg className="h-3.5 w-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi, I would like to know more about Vajra Villas at Ganapur.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800 transition active:scale-95"
        >
          <svg className="h-3.5 w-3.5 text-emerald-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.18 8.18 0 0 1-5.82 2.41c-1.47 0-2.92-.39-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => open()}
          aria-label="Open enquiry form"
          className="flex flex-[1.2] items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition active:scale-95"
        >
          <span>Enquire</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent-coral" />
        </button>
      </div>
    </aside>
  );
}
