import { motion } from 'framer-motion';
import { Award, Check, MapPinned, ShieldCheck, Utensils } from 'lucide-react';
import { BRAND_INFO, PROCESS_STEPS } from '../data/eventsData';

export function ExperienceProcessSection() {
  const pillars = [
    { icon: Award, label: `${BRAND_INFO.rating} Reputation`, sub: 'Trusted Davangere families' },
    { icon: Utensils, label: 'In-House Catering', sub: 'Banana-leaf & live counters' },
    { icon: ShieldCheck, label: 'On-Time Handover', sub: 'Ready before rituals begin' },
    { icon: MapPinned, label: 'Central Karnataka', sub: 'Mantapas, lawns & homes' },
  ];

  return (
    <section className="bg-brand-deep py-16 text-canvas sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Story + Real Execution Photo */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-md border border-accent/45 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-light">
              The Sadguru Promise
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Gracious Hospitality Meets{' '}
              <span className="italic text-accent-light">Precision Craft</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-canvas/80">
              Operating from Siramagondanahalli and Shamanur Road in Davangere, Sadguru&apos;s Event
              Management brings floral artistry, temple mandap fabrication, lighting, and festive
              catering under one accountable team.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-accent/30">
              <img
                src="/images/grand-jaali-wedding-stage.webp"
                alt="Sadguru Events multi-panel jaali wedding stage in live execution"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {pillars.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm"
                >
                  <Icon className="h-4 w-4 text-accent-light" />
                  <p className="mt-1.5 text-xs font-semibold text-canvas">{label}</p>
                  <p className="text-[11px] text-canvas/65">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 4-Step Planning Timeline */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-accent/25 bg-brand-dark/55 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                    Stress-Free Planning
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold">
                    From First Call to Final Aarti
                  </h3>
                </div>
                <span className="hidden rounded-md border border-accent/35 px-2.5 py-1 text-[11px] font-semibold text-accent-light sm:inline-block">
                  4 Clear Milestones
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex gap-4 rounded-xl border border-white/10 bg-brand-deep/65 p-4 transition hover:border-accent/45"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/45 bg-accent/15 font-serif text-base font-bold text-accent-light">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 font-serif text-lg font-semibold text-canvas">
                        {step.title}
                        <Check className="h-3.5 w-3.5 text-accent" />
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-canvas/75 sm:text-sm">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
