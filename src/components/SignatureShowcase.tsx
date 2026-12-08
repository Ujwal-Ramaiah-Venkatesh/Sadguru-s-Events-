import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Images, MapPin, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { SPOTLIGHT_SETUPS, SpotlightSetup } from '../data/eventsData';

interface SignatureShowcaseProps {
  onBookSetup: (setup: SpotlightSetup) => void;
  onExploreGallery: () => void;
}

export function SignatureShowcase({ onBookSetup, onExploreGallery }: SignatureShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const active = SPOTLIGHT_SETUPS[selectedIndex];

  const handleSelectSetup = (idx: number) => {
    setSelectedIndex(idx);

    // Scroll back up to the Spotlight card whenever its top is scrolled off-screen
    if (spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect();
      const navbarOffset = window.innerWidth >= 768 ? 88 : 74;
      if (rect.top < navbarOffset || rect.top > window.innerHeight * 0.45) {
        const targetY = window.scrollY + rect.top - navbarOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="showcase" className="bg-canvas-warm py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/45 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            <Sparkles className="h-3 w-3 text-accent-dark" />
            Signature Spotlight
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Real Stage Productions,{' '}
            <span className="italic text-brand">Ready to Customize</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Select any of our five signature installations below to inspect its architectural
            details and reserve this exact look for your venue.
          </p>
        </div>

        {/* Main Spotlight Card */}
        <div
          ref={spotlightRef}
          className="mt-8 overflow-hidden rounded-xl border border-brand/15 bg-white shadow-editorial"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[16/10] bg-brand-deep lg:col-span-7 lg:aspect-auto lg:min-h-[430px]">
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-brand-deep/15" />

                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-accent/50 bg-brand-deep/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light backdrop-blur-sm">
                    {active.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-ink shadow-sm">
                    <MapPin className="h-3 w-3 text-brand" />
                    {active.location}
                  </span>
                </div>
              </div>

              {/* Details Panel */}
              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
                    Setup 0{selectedIndex + 1} / 0{SPOTLIGHT_SETUPS.length}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{active.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-md border border-brand/15 bg-brand-tint/60 px-2.5 py-1.5 text-xs font-medium text-brand-deep"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-dark" />
                        {chip}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 border-l-2 border-accent pl-3 text-xs font-medium text-muted">
                    <span className="font-semibold text-ink">Ideal For:</span> {active.idealFor}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onBookSetup(active)}
                    className="btn-architectural group inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-deep bg-brand-deep px-5 py-3 text-xs font-bold uppercase tracking-[0.13em] text-canvas hover:bg-brand"
                  >
                    <span>Book This Exact Setup</span>
                    <ArrowRight className="h-3.5 w-3.5 text-accent-light transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={onExploreGallery}
                    className="btn-architectural inline-flex items-center justify-center gap-2 rounded-xl border border-brand/25 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-brand-deep hover:border-accent"
                  >
                    <Images className="h-3.5 w-3.5 text-accent-dark" />
                    <span>Full Gallery</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 5 Clickable Thumbnail Selector Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SPOTLIGHT_SETUPS.map((setup, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={setup.id}
                type="button"
                onClick={() => handleSelectSetup(idx)}
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-accent bg-brand-deep text-canvas shadow-gold ring-2 ring-accent/35'
                    : 'border-brand/15 bg-white text-ink hover:border-accent/60'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-deep">
                  <img
                    src={setup.image}
                    alt={setup.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      isSelected ? 'bg-accent text-brand-deep' : 'bg-brand-deep/80 text-canvas'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3">
                  <p
                    className={`truncate text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      isSelected ? 'text-accent-light' : 'text-accent-dark'
                    }`}
                  >
                    {setup.category}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug">
                    {setup.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
