import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EVENT_INFO } from '../config/registrationConfig';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function CinematicIntro({ visible, onComplete }: CinematicIntroProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const duration = shouldReduceMotion ? 900 : 2750;
    const timer = window.setTimeout(() => {
      onComplete();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.35 : 0.75, ease: EASE_CINEMATIC }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#040712] px-6 select-none"
          aria-label="Opening ceremony animation"
        >
          {/* Connected ambient radial glow */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0.6 } : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 0.85, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE_CINEMATIC }}
            className="pointer-events-none absolute h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(244,201,93,0.18)_0%,rgba(34,211,238,0.08)_46%,transparent_72%)] blur-3xl"
          />

          {/* Subtle golden halo ring expanding smoothly behind the emblem */}
          {!shouldReduceMotion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: [0, 0.45, 0.25], scale: [0.85, 1.04, 1.1] }}
              transition={{ duration: 2.2, ease: EASE_CINEMATIC }}
              className="pointer-events-none absolute h-80 w-80 rounded-full border border-amber-300/25 sm:h-96 sm:w-96"
              aria-hidden="true"
            />
          )}

          {/* Delicate ECG pulse sweep connected behind the crest */}
          {!shouldReduceMotion && (
            <svg
              viewBox="0 0 1200 120"
              className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-1/2 opacity-35"
              aria-hidden="true"
            >
              <motion.path
                d="M 0 60 L 430 60 L 454 60 L 470 32 L 486 90 L 504 16 L 522 100 L 538 48 L 552 60 L 648 60 L 664 46 L 680 74 L 698 22 L 716 96 L 732 60 L 1200 60"
                fill="none"
                stroke="url(#introPulseGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0.25] }}
                transition={{ duration: 1.9, ease: EASE_CINEMATIC }}
              />
              <defs>
                <linearGradient id="introPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="32%" stopColor="#22D3EE" />
                  <stop offset="68%" stopColor="#F4C95D" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {/* Gradual Logo & Title Reveal */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.91, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: -6 }}
            transition={{ duration: 1.05, ease: EASE_CINEMATIC }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <div className="relative mb-6 rounded-3xl border border-amber-400/25 bg-[#080e1f]/90 p-3.5 shadow-[0_0_70px_rgba(244,201,93,0.16)]">
              <img
                src="/assets/previews/as-medical-emblem-v2.svg"
                alt="Amizhtha Sanjeevigal AS Medical Emblem"
                className="h-44 w-48 object-contain sm:h-56 sm:w-64"
              />
            </div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_CINEMATIC }}
              className="font-mono-tech text-xs tracking-[0.35em] text-cyan-300 uppercase sm:text-sm"
            >
              {EVENT_INFO.organization}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.68, ease: EASE_CINEMATIC }}
              className="mt-2 font-display text-3xl font-bold tracking-wide text-gold-gradient sm:text-5xl"
            >
              {EVENT_INFO.eventTitle}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.92, ease: EASE_CINEMATIC }}
              className="mt-2 text-sm text-slate-300 sm:text-base"
            >
              {EVENT_INFO.mainTagline} — {EVENT_INFO.supportingTagline}
            </motion.p>
          </motion.div>

          {/* Accessible Skip Intro button */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            onClick={onComplete}
            className="absolute right-6 bottom-6 z-20 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Skip Intro
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
