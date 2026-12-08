import { ArrowRight, Check, Crown, Users } from 'lucide-react';
import { useState } from 'react';
import { PACKAGE_CATEGORIES, PackageTier } from '../data/eventsData';

interface PackagesSectionProps {
  onSelectPackage: (categoryLabel: string, tier: PackageTier) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(PACKAGE_CATEGORIES[0].id);
  const currentCategory =
    PACKAGE_CATEGORIES.find((cat) => cat.id === activeTabId) ?? PACKAGE_CATEGORIES[0];

  return (
    <section id="packages" className="bg-canvas-warm py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md border border-accent/45 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Curated Packages
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Transparent Tiers for <span className="italic text-brand">Every Scale</span>
            </h2>
            <p className="mt-2 text-sm text-muted">{currentCategory.tagline}</p>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex w-full flex-wrap gap-2 lg:w-auto">
            {PACKAGE_CATEGORIES.map((cat) => {
              const active = cat.id === currentCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTabId(cat.id)}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    active
                      ? 'border-brand-deep bg-brand-deep text-canvas shadow-sm'
                      : 'border-brand/20 bg-white text-ink hover:border-accent'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {currentCategory.tiers.map((tier) => {
            const isRecommended = Boolean(tier.recommended);
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-xl border p-6 transition-all sm:p-7 ${
                  isRecommended
                    ? 'border-accent bg-brand-deep text-canvas shadow-editorial'
                    : 'border-brand/15 bg-white text-ink shadow-sm hover:border-accent/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${
                        isRecommended
                          ? 'bg-accent text-brand-deep'
                          : 'border border-brand/15 bg-brand-tint text-brand'
                      }`}
                    >
                      {isRecommended && <Crown className="h-3 w-3" />}
                      {tier.badge ?? tier.priceHint}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                        isRecommended ? 'text-accent-light' : 'text-muted'
                      }`}
                    >
                      <Users className="h-3.5 w-3.5" />
                      {tier.guestRange}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
                    {tier.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-semibold uppercase tracking-[0.14em] ${
                      isRecommended ? 'text-accent-light' : 'text-accent-dark'
                    }`}
                  >
                    {tier.priceHint}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isRecommended ? 'text-canvas/80' : 'text-muted'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <div
                    className={`my-5 h-px w-full ${
                      isRecommended ? 'bg-white/15' : 'bg-brand/10'
                    }`}
                  />

                  <ul className="space-y-2.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isRecommended ? 'text-accent-light' : 'text-brand'
                          }`}
                        />
                        <span className={isRecommended ? 'text-canvas/90' : 'text-ink'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(currentCategory.label, tier)}
                  className={`btn-architectural group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] ${
                    isRecommended
                      ? 'border-accent bg-accent text-brand-deep hover:bg-accent-light'
                      : 'border-brand-deep bg-brand-deep text-canvas hover:bg-brand'
                  }`}
                >
                  <span>Request {tier.name} Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
