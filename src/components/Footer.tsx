import { Instagram, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/eventsData';
import { NavSectionId, PRIMARY_NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-accent/25 bg-brand-deep pb-24 pt-12 text-canvas md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Emblem Badge + Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/45 bg-brand-deep p-1.5 shadow-gold">
                <img
                  src={BRAND_INFO.logoUrl}
                  alt={BRAND_INFO.fullName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-canvas">
                  {BRAND_INFO.fullName}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-accent-light">
                  {BRAND_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-canvas/70">
              Bespoke wedding mandaps, floral reception stages, naming &amp; cradle setups, bridal
              car decorations, and traditional Karnataka catering across Davangere.
            </p>
          </div>

          {/* 5 Primary Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
              Explore
            </p>
            <ul className="mt-3 space-y-2">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-xs font-medium text-canvas/80 transition hover:text-accent-light"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
              Davangere Desk
            </p>
            <div className="mt-3 space-y-2.5 text-xs text-canvas/80">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-light" />
                <span>{BRAND_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                <a href={BRAND_INFO.phoneHref} className="hover:text-accent-light">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-light"
                >
                  {BRAND_INFO.instagramHandle}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-canvas/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.fullName}. All rights reserved.
          </p>
          <p>{BRAND_INFO.region}</p>
        </div>
      </div>
    </footer>
  );
}
