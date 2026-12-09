import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, Star, Users } from 'lucide-react';
import { BRAND_INFO } from '../data/eventsData';

interface HeroProps {
  onViewPackages: () => void;
  onBookClick: () => void;
}

export function Hero({ onViewPackages, onBookClick }: HeroProps) {
  return (
    <section
      id="home"
      className="hero-viewport relative flex w-full flex-col justify-between overflow-hidden bg-brand-deep text-canvas"
    >
      {/* Dual-View Art-Directed Backgrounds */}
      <div className="pointer-events-none absolute inset-0">
        {/* Desktop & Tablet 16:9 Hero Stage */}
        <img
          src="/images/grand-honeycomb-led-stage.webp"
          alt="Sadguru Events grand honeycomb LED and crystal chandelier reception stage in Davangere"
          loading="eager"
          fetchPriority="high"
          className="hidden h-full w-full object-cover object-center md:block"
        />
        {/* Mobile Portrait 9:16 Traditional Temple Mandap */}
        <img
          src="/images/temple-mandap-crimson.webp"
          alt="Sadguru Events carved temple wedding mandap with crimson and rose florals in Davangere"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center md:hidden"
        />

        {/* Multi-layer rich maroon scrim for crisp 100% legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/85 via-brand-deep/60 to-brand-deep/90" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(36, 10, 18, 0.35) 0%, rgba(22, 6, 11, 0.78) 100%)',
          }}
        />
      </div>

      {/* Top Spacer for visual balance */}
      <div className="relative z-10 hidden h-6 md:block" />

      {/* Centered Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-6 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-md border border-accent/45 bg-brand-deep/75 px-3 py-1.5 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-light" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-light sm:text-[11px]">
            {BRAND_INFO.city}&apos;s Bespoke Celebrations
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-canvas sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Crafting Timeless{' '}
          <span className="block font-normal italic text-accent-light sm:inline">
            Royal Celebrations
          </span>
        </motion.h1>

        {/* 1-line specialty bar */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-canvas/90 sm:text-sm"
        >
          Temple Mandaps <span className="mx-1.5 text-accent">•</span> Custom Stages{' '}
          <span className="mx-1.5 text-accent">•</span> Royal Catering
        </motion.p>

        {/* Concise desktop subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 hidden max-w-2xl text-sm leading-relaxed text-canvas/80 md:block md:text-base"
        >
          End-to-end wedding decor, naming &amp; cradle pavilions, floral bridal cars, and authentic
          Karnataka hospitality across Davangere &amp; Central Karnataka.
        </motion.p>

        {/* Architectural Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={onViewPackages}
            className="btn-architectural group inline-flex items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-brand-deep shadow-gold hover:bg-accent-light"
          >
            <span>View Packages</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-architectural group inline-flex items-center justify-center gap-2 rounded-xl border border-canvas/45 bg-brand-deep/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-canvas backdrop-blur-sm hover:border-accent-light hover:bg-brand-deep/90"
          >
            <span>Book Consultation</span>
            <ArrowRight className="h-4 w-4 text-accent-light transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Desktop & Tablet Bottom Trust Bar — Hidden on mobile so it never collides with sticky bottom nav */}
      <div className="relative z-10 hidden border-t border-white/15 bg-brand-deep/75 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-8 px-6 py-3.5 text-xs font-medium tracking-wide text-canvas/90 lg:gap-12">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span>{BRAND_INFO.rating} Client Satisfaction</span>
          </div>
          <span className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent-light" />
            <span>{BRAND_INFO.capacity}</span>
          </div>
          <span className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent-light" />
            <span>{BRAND_INFO.region}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
