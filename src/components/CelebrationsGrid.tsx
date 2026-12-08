import { motion } from 'framer-motion';
import { ArrowUpRight, Users } from 'lucide-react';
import { CELEBRATION_CATEGORIES } from '../data/eventsData';

interface CelebrationsGridProps {
  onSelectCategory: (eventLabel: string) => void;
}

export function CelebrationsGrid({ onSelectCategory }: CelebrationsGridProps) {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Celebrations We Craft
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Four Pillars of <span className="italic text-brand">Davangere Festivities</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every setup below is photographed from Sadguru&apos;s real executions across kalyana
            mantapas, lawns, and family residences.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CELEBRATION_CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-brand/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-editorial"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-deep">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/20 to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-md border border-accent/40 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light backdrop-blur-sm">
                  {item.tag}
                </span>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-canvas">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent-light">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <p className="text-xs leading-relaxed text-muted sm:text-sm">{item.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-brand/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink">
                    <Users className="h-3.5 w-3.5 text-accent-dark" />
                    {item.startingGuests}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand transition hover:text-accent-dark"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
