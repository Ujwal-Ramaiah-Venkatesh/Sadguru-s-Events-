import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { CEREMONY_ITEMS } from '../data/eventsData';

interface WeddingAccordionProps {
  onInquireCeremony: (ceremonyTitle: string) => void;
}

export function WeddingAccordion({ onInquireCeremony }: WeddingAccordionProps) {
  const [openId, setOpenId] = useState<string>(CEREMONY_ITEMS[0].id);
  const activeItem = CEREMONY_ITEMS.find((c) => c.id === openId) ?? CEREMONY_ITEMS[0];

  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Cultural &amp; Ceremony Expertise
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Tailored for Every <span className="italic text-brand">Sacred Ritual</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Expand each ritual below to preview authentic decor pairings and dedicated inclusions
            crafted for South Indian family traditions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Accordion List */}
          <div className="space-y-3 lg:col-span-6">
            {CEREMONY_ITEMS.map((item) => {
              const isOpen = item.id === activeItem.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-accent bg-white shadow-editorial'
                      : 'border-brand/15 bg-white/75 hover:border-accent/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-dark">
                        {item.kanSubtitle}
                      </p>
                      <h3 className="mt-0.5 font-serif text-lg font-semibold text-ink sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 border-accent bg-brand-deep text-accent-light'
                          : 'border-brand/15 bg-canvas text-brand'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-brand/10 px-5 pb-5 pt-3.5">
                          <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                          <ul className="mt-3.5 space-y-2">
                            {item.inclusions.map((inc) => (
                              <li key={inc} className="flex items-start gap-2 text-xs text-ink">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => onInquireCeremony(item.title)}
                            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand hover:text-accent-dark"
                          >
                            <span>Plan This Ceremony</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Synchronized Ceremony Photograph */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-brand/15 bg-brand-deep shadow-editorial">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.25 }}
                  className="relative aspect-[4/3] w-full overflow-hidden"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/15 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-canvas">
                    <span className="inline-block rounded-md border border-accent/45 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent-light">
                      {activeItem.kanSubtitle}
                    </span>
                    <h4 className="mt-2 font-serif text-2xl font-semibold">{activeItem.title}</h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
