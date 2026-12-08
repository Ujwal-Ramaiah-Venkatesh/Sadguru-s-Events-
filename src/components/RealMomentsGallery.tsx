import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Instagram, MapPin, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BRAND_INFO,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
} from '../data/eventsData';

export function RealMomentsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const currentPhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Real Moments Gallery
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Executed Across <span className="italic text-brand">Davangere Venues</span>
            </h2>
          </div>

          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-brand/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep transition hover:border-accent"
          >
            <Instagram className="h-4 w-4 text-accent-dark" />
            <span>Follow {BRAND_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* Category Filter Tags (square-radius architectural buttons) */}
        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.11em] transition ${
                  active
                    ? 'border-brand-deep bg-brand-deep text-canvas shadow-sm'
                    : 'border-brand/15 bg-white text-ink hover:border-accent'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Responsive Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((photo, index) => (
            <motion.button
              layout
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand/15 bg-brand-deep text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/75 text-canvas opacity-85 backdrop-blur-sm transition group-hover:bg-accent group-hover:text-brand-deep">
                <Expand className="h-3.5 w-3.5" />
              </span>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-canvas">
                <span className="inline-block rounded bg-accent/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-deep">
                  {photo.category}
                </span>
                <h3 className="mt-1.5 font-serif text-base font-semibold leading-snug sm:text-lg">
                  {photo.title}
                </h3>
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-canvas/80">
                  <MapPin className="h-3 w-3 text-accent-light" />
                  {photo.location}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Lightbox */}
      <AnimatePresence>
        {currentPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-deep/95 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-accent/35 bg-brand-deep shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={currentPhoto.title}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-canvas">
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-semibold sm:text-lg">
                    {currentPhoto.title}
                  </p>
                  <p className="text-[11px] text-accent-light">
                    {currentPhoto.category} • {currentPhoto.location} ({lightboxIndex + 1} /{' '}
                    {filtered.length})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="rounded-lg border border-white/15 p-2 text-canvas hover:bg-white/10"
                  aria-label="Close lightbox"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center bg-black/40 p-2 sm:p-4">
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.title}
                  className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-accent/40 bg-brand-deep/85 text-canvas hover:bg-accent hover:text-brand-deep"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-accent/40 bg-brand-deep/85 text-canvas hover:bg-accent hover:text-brand-deep"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
