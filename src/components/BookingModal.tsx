import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck2, MessageCircle, Sparkles, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/eventsData';

interface BookingModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function BookingModal({ open, initialSubject = '', onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(initialSubject || 'Wedding & Temple Mandap');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('300 – 600 Guests');

  useEffect(() => {
    if (initialSubject) {
      setEventType(initialSubject);
    }
  }, [initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Namaskara ${BRAND_INFO.fullName}!`,
      `Consultation Request from Website:`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Selected Setup / Service: ${eventType}`,
      `• Estimated Guests: ${guestCount}`,
      `• Event Date: ${eventDate || 'To be finalized'}`,
    ].join('\n');

    const url = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-brand-deep/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-accent/40 bg-canvas shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Book Consultation"
          >
            <div className="flex items-center justify-between border-b border-accent/25 bg-brand-deep px-5 py-4 text-canvas">
              <div className="flex items-center gap-2.5">
                <CalendarCheck2 className="h-5 w-5 text-accent-light" />
                <div>
                  <h3 className="font-serif text-lg font-semibold">Book Your Consultation</h3>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-accent-light">
                    {BRAND_INFO.fullName} • {BRAND_INFO.city}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 p-1.5 text-canvas/80 hover:bg-white/10"
                aria-label="Close booking modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
              {initialSubject && (
                <div className="flex items-center gap-2 rounded-lg border border-accent/40 bg-brand-tint px-3 py-2 text-xs font-medium text-brand-deep">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent-dark" />
                  <span className="truncate">Selected: {initialSubject}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  Celebration / Setup
                </label>
                <input
                  type="text"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  Estimated Guest Count
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                >
                  <option>50 – 150 Guests</option>
                  <option>150 – 300 Guests</option>
                  <option>300 – 600 Guests</option>
                  <option>600 – 1,000 Guests</option>
                  <option>1,000 – 1,500+ Guests</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-architectural inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent bg-brand-deep px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-canvas hover:bg-brand"
              >
                <MessageCircle className="h-4 w-4 text-accent-light" />
                <span>Confirm via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
