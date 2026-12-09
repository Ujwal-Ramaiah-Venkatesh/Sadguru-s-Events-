import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/eventsData';

interface SplashLoaderProps {
  onComplete?: () => void;
}

const SESSION_KEY = 'sadguru_splash_seen';

export function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [visible, setVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setVisible(false);
      onComplete?.();
    }, 650);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  const dismissNow = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismissNow}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-brand-deep px-6 text-center"
          aria-label="Loading Sadguru Events"
        >
          {/* Subtle radial warm glow behind the transparent emblem */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(circle at center, rgba(200, 155, 84, 0.18) 0%, rgba(36, 10, 18, 0) 62%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <img
              src={BRAND_INFO.logoUrl}
              alt={BRAND_INFO.fullName}
              className="h-32 w-32 object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:h-40 sm:w-40"
            />

            <p className="mt-5 font-serif text-lg tracking-wide text-canvas sm:text-xl">
              {BRAND_INFO.fullName}
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.26em] text-accent-light/85">
              {BRAND_INFO.tagline}
            </p>

            {/* Slim metallic gold progress bar */}
            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/15 sm:w-56">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.58, ease: [0.25, 1, 0.5, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-accent-dark via-accent-light to-accent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
