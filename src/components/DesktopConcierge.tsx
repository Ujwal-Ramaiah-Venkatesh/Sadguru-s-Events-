import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/eventsData';

export function DesktopConcierge() {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BRAND_INFO.fullName}, I would like to inquire about event & catering availability in Davangere.`
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-xl border border-accent/35 bg-brand-deep/95 p-1.5 shadow-editorial backdrop-blur-md lg:flex">
      <a
        href={BRAND_INFO.phoneHref}
        className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition hover:bg-white/10"
      >
        <Phone className="h-3.5 w-3.5 text-accent-light" />
        <span>Call Us</span>
      </a>
      <span className="h-5 w-px bg-white/15" />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-deep transition hover:bg-accent-light"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp Concierge</span>
      </a>
    </div>
  );
}
