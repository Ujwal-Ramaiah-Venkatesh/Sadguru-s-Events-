import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Quote, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BRAND_INFO, TESTIMONIALS } from '../data/eventsData';

const EVENT_TYPE_OPTIONS = [
  'Wedding & Temple Mandap',
  'Evening Reception Stage',
  'Naming / Cradle Ceremony',
  'Seemantha / Haldi / Mehendi',
  'Birthday / Garden Party',
  'Catering & Live Counters',
  'Bridal Car & Pooja Decor',
];

export function TestimonialsAndContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [eventDate, setEventDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Namaskara ${BRAND_INFO.fullName}!`,
      `I would like to book an event consultation in Davangere.`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Event Type: ${eventType}`,
      `• Preferred Date: ${eventDate || 'Flexible / To be discussed'}`,
    ].join('\n');

    const url = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-canvas-warm py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials Band */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-md border border-accent/45 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Client Words
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Trusted by <span className="italic text-brand">Davangere Families</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-white px-4 py-2 text-xs font-semibold text-brand-deep">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>{BRAND_INFO.rating} Across Local Directories</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-brand/15 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-accent/60" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <footer className="mt-5 border-t border-brand/10 pt-3.5">
                  <p className="font-serif text-base font-semibold text-brand-deep">{t.name}</p>
                  <p className="text-[11px] font-medium text-muted">
                    {t.event} • {t.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Consultation Form + Location & Hubs */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Business Details */}
          <div className="flex flex-col justify-between rounded-xl border border-accent/30 bg-brand-deep p-6 text-canvas sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-md border border-accent/45 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                Visit &amp; Connect
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                {BRAND_INFO.fullName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-canvas/75">
                Meet our planners to review mandap dimensions, floral color palettes, and live
                catering tasting options for your upcoming celebration.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-canvas">Davangere Operations</p>
                    <p className="text-xs leading-relaxed text-canvas/75">{BRAND_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-canvas">Consultation Hours</p>
                    <p className="text-xs text-canvas/75">{BRAND_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-canvas">Direct Line &amp; WhatsApp</p>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="text-xs text-accent-light hover:underline"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-canvas">Email</p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-xs text-canvas/80 hover:text-accent-light"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
                Active Service Pockets in Davangere
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {BRAND_INFO.serviceHubs.map((hub) => (
                  <span
                    key={hub}
                    className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-canvas/85"
                  >
                    {hub}
                  </span>
                ))}
              </div>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-light hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram: {BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Instant 4-Field Consultation Form */}
          <div className="rounded-xl border border-brand/15 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-7">
            <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Instant WhatsApp Inquiry
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Check Venue Date &amp; Get a Custom Quote
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Fill in four quick details to send a pre-formatted celebration brief directly to our
              Davangere planning desk on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
                >
                  Your Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rajesh Kulkarni"
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-type"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
                >
                  Event Type *
                </label>
                <select
                  id="consult-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                >
                  {EVENT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-date"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
                >
                  Preferred Event Date
                </label>
                <input
                  id="consult-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div className="pt-2 sm:col-span-2">
                <button
                  type="submit"
                  className="btn-architectural inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent bg-brand-deep px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-canvas shadow-sm hover:bg-brand"
                >
                  <MessageCircle className="h-4 w-4 text-accent-light" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
