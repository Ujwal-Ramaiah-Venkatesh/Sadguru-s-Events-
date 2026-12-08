import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CORE_SERVICES } from '../data/eventsData';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Core Capabilities
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Decor, Production &amp; <span className="italic text-brand">Culinary Craft</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every pillar of your celebration—from carved temple architecture and floral bridal cars
            to plantain-leaf dining—is produced by Sadguru&apos;s dedicated Davangere crew.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group grid grid-cols-1 overflow-hidden rounded-xl border border-brand/15 bg-white shadow-sm transition-all duration-300 hover:border-accent/60 hover:shadow-editorial sm:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep sm:col-span-5 sm:aspect-auto">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md border border-accent/45 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-ink">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-dark" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-brand/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand transition hover:text-accent-dark"
                  >
                    <span>Consult on {service.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
