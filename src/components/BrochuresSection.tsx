import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Download, Eye, FileText, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_INFO, BROCHURES, BrochureItem } from '../data/eventsData';
import { downloadBrochurePdf } from '../utils/pdfBrochure';

export function BrochuresSection() {
  const [previewItem, setPreviewItem] = useState<BrochureItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  return (
    <section id="brochures" className="bg-canvas-warm py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/45 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              <BookOpen className="h-3 w-3 text-accent-dark" />
              Brochures &amp; Lookbooks
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Downloadable <span className="italic text-brand">Catalogs &amp; Menus</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Preview our stage lookbooks, Karnataka catering menus, and ceremony guides online or
            download clean PDFs to share with family elders.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BROCHURES.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-brand/15 bg-white shadow-sm transition-all duration-300 hover:border-accent/60 hover:shadow-editorial"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep">
                  <img
                    src={doc.coverImage}
                    alt={doc.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/25 to-transparent" />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-md border border-accent/45 bg-brand-deep/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light">
                      {doc.category}
                    </span>
                    <span className="rounded-md bg-white/95 px-2 py-1 text-[10px] font-semibold text-ink">
                      {doc.updated}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-canvas">
                    <p className="text-[11px] text-accent-light">{doc.subtitle}</p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold leading-snug">
                      {doc.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs leading-relaxed text-muted sm:text-sm">{doc.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {doc.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs text-ink">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-brand/10 bg-canvas/50 p-4">
                <button
                  type="button"
                  onClick={() => setPreviewItem(doc)}
                  className="btn-architectural inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand/25 bg-white px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep hover:border-accent"
                >
                  <Eye className="h-3.5 w-3.5 text-accent-dark" />
                  <span>View PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadBrochurePdf(doc)}
                  className="btn-architectural inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand-deep bg-brand-deep px-3 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-canvas hover:bg-brand"
                >
                  <Download className="h-3.5 w-3.5 text-accent-light" />
                  <span>Download PDF</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lookbook / PDF Modal Preview */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-deep/80 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-accent/40 bg-canvas shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={previewItem.title}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-accent/25 bg-brand-deep px-4 py-3.5 text-canvas sm:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileText className="h-4 w-4 shrink-0 text-accent-light" />
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base font-semibold sm:text-lg">
                      {previewItem.title}
                    </p>
                    <p className="truncate text-[10px] uppercase tracking-[0.16em] text-accent-light/85">
                      {BRAND_INFO.fullName} • {previewItem.updated}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-lg border border-white/15 p-1.5 text-canvas/80 hover:bg-white/10 hover:text-white"
                  aria-label="Close brochure preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Lookbook Content Sheet */}
              <div className="overflow-y-auto p-5 sm:p-7">
                <div className="overflow-hidden rounded-xl border border-brand/15 bg-white">
                  <div className="relative h-48 w-full bg-brand-deep sm:h-60">
                    <img
                      src={previewItem.coverImage}
                      alt={previewItem.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-canvas">
                      <div>
                        <span className="rounded bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-deep">
                          {previewItem.category}
                        </span>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold sm:text-2xl">
                          {previewItem.title}
                        </h3>
                      </div>
                      <img
                        src={BRAND_INFO.logoUrl}
                        alt="Sadguru Emblem"
                        className="hidden h-12 w-12 object-contain sm:block"
                      />
                    </div>
                  </div>

                  <div className="space-y-5 p-5 sm:p-6">
                    <p className="text-sm leading-relaxed text-muted">{previewItem.summary}</p>

                    {previewItem.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="rounded-lg border border-brand/10 bg-canvas/70 p-4"
                      >
                        <h4 className="font-serif text-base font-semibold text-brand-deep">
                          {sec.heading}
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {sec.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2 text-xs text-ink sm:text-sm">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div className="rounded-lg border border-accent/35 bg-brand-tint/60 p-4 text-xs text-brand-deep">
                      <p className="font-semibold">
                        {BRAND_INFO.fullName} — {BRAND_INFO.city}
                      </p>
                      <p className="mt-1 text-muted">{BRAND_INFO.address}</p>
                      <p className="mt-1 font-medium">
                        {BRAND_INFO.phoneDisplay} • {BRAND_INFO.instagramHandle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand/15 bg-white px-4 py-3.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:border-accent"
                >
                  <Printer className="h-3.5 w-3.5 text-brand" />
                  <span>Print Sheet</span>
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="rounded-lg px-3.5 py-2 text-xs font-semibold text-muted hover:text-ink"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadBrochurePdf(previewItem)}
                    className="btn-architectural inline-flex items-center gap-2 rounded-lg border border-accent bg-brand-deep px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-canvas hover:bg-brand"
                  >
                    <Download className="h-3.5 w-3.5 text-accent-light" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
