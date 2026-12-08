import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarCheck2, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/eventsData';

export type NavSectionId = 'home' | 'services' | 'gallery' | 'brochures' | 'contact';

export const PRIMARY_NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'brochures', label: 'Brochures' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onBookClick: () => void;
}

export function Navbar({ activeSection, onNavigate, onBookClick }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-accent/20 bg-canvas/95 backdrop-blur-md md:h-[4.75rem]">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="absolute inset-x-0 top-0 z-10 h-[2.5px] bg-gradient-to-r from-brand via-accent to-accent-light"
      />

      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-8">
        {/* Left: Emblem + Brand Name + City */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex min-w-0 items-center gap-2.5 text-left focus:outline-none"
          aria-label="Scroll to top of Sadguru Events"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-brand-deep p-1 shadow-sm transition-transform duration-200 group-hover:scale-105 md:h-11 md:w-11">
            <img
              src={BRAND_INFO.logoUrl}
              alt="Sadguru Events emblem"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-serif text-base font-semibold tracking-tight text-brand-deep sm:text-lg">
              {BRAND_INFO.fullName}
            </span>
            <span className="block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:text-[11px]">
              {BRAND_INFO.city} • Events &amp; Catering
            </span>
          </div>
        </button>

        {/* Center (Desktop & Tablet md+): Exact same 5 links as Mobile */}
        <nav className="hidden items-center gap-1 md:flex lg:gap-2" aria-label="Primary Navigation">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-lg px-2.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors lg:px-3.5 ${
                  isActive
                    ? 'text-brand-deep'
                    : 'text-muted hover:bg-brand-tint/60 hover:text-brand-deep'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    className="absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Subtle Call (desktop) + Architectural Book CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={BRAND_INFO.phoneHref}
            className="hidden items-center gap-1.5 rounded-xl border border-brand/20 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep transition hover:border-accent hover:bg-brand-tint/40 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-accent-dark" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-architectural inline-flex items-center gap-1.5 rounded-xl border border-accent/60 bg-brand-deep px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-canvas shadow-sm hover:border-accent hover:bg-brand sm:px-4 sm:py-2.5 sm:text-xs"
          >
            <CalendarCheck2 className="h-3.5 w-3.5 text-accent-light" />
            <span className="md:hidden">Book Now</span>
            <span className="hidden md:inline lg:hidden">Book</span>
            <span className="hidden lg:inline">Book Consultation</span>
          </button>
        </div>
      </div>
    </header>
  );
}
