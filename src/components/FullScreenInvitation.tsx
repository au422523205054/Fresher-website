import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Calendar,
  Stethoscope,
  Sparkles,
  HeartHandshake,
  Music,
  Mic2,
  Gamepad2,
} from 'lucide-react';
import { EVENT_INFO, EVENT_OPTIONS, type EventId } from '../config/registrationConfig';

interface FullScreenInvitationProps {
  open: boolean;
  onClose: () => void;
}

const FLOATING_SPARKS = [
  { top: '10%', left: '9%', size: 6, color: '#F4C95D', delay: 0 },
  { top: '18%', left: '88%', size: 5, color: '#22D3EE', delay: 0.4 },
  { top: '76%', left: '10%', size: 5, color: '#E879F9', delay: 0.7 },
  { top: '84%', left: '86%', size: 6, color: '#F4C95D', delay: 0.2 },
  { top: '45%', left: '5%', size: 4, color: '#38BDF8', delay: 0.9 },
  { top: '54%', left: '93%', size: 4, color: '#F4C95D', delay: 0.5 },
];

const EVENT_ICONS: Record<EventId, typeof Music> = {
  Dance: Music,
  Singing: Mic2,
  Games: Gamepad2,
  'Other Activities': Sparkles,
};

export function FullScreenInvitation({ open, onClose }: FullScreenInvitationProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const prevBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="fullscreen-invitation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="invitation-heading"
          className="fixed inset-0 z-50 h-[100dvh] w-screen overscroll-contain overflow-x-hidden overflow-y-auto bg-[#040712]"
        >
          {/* Ambient Royal Gala Glows */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,201,93,0.18)_0%,rgba(34,211,238,0.08)_48%,transparent_75%)] blur-3xl" />
            <div className="absolute right-0 -bottom-32 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.14)_0%,transparent_72%)] blur-3xl" />
            <div className="bg-gala-grid absolute inset-0 opacity-65" />

            {!shouldReduceMotion &&
              FLOATING_SPARKS.map((spark, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0.25, scale: 0.85 }}
                  animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.85, 1.25, 0.85] }}
                  transition={{
                    duration: 3.4,
                    delay: spark.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full"
                  style={{
                    top: spark.top,
                    left: spark.left,
                    width: spark.size,
                    height: spark.size,
                    backgroundColor: spark.color,
                    boxShadow: `0 0 14px ${spark.color}`,
                  }}
                />
              ))}
          </div>

          {/* Persistent Top-Right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close invitation"
            className="fixed top-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-[#090f22]/90 px-4 py-2 text-xs font-bold tracking-wider text-amber-100 uppercase shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md transition hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:top-6 sm:right-6"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>

          {/* Full-Screen Framed Gala Invitation Canvas */}
          <div className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center p-3 py-14 sm:p-8 sm:py-14">
            <motion.article
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-amber-400/35 bg-gradient-to-b from-[#0b132b]/95 via-[#070c1c]/98 to-[#050812]/98 px-5 py-9 text-center shadow-[0_28px_110px_rgba(0,0,0,0.85)] sm:rounded-[36px] sm:px-12 sm:py-12"
            >
              {/* Inner Hairline Gold Border */}
              <div
                className="pointer-events-none absolute inset-3 rounded-[20px] border border-amber-300/20 sm:inset-5 sm:rounded-[26px]"
                aria-hidden="true"
              />

              {/* Ornate Corner Filigree Accents */}
              <svg
                className="pointer-events-none absolute top-5 left-5 h-10 w-10 text-amber-300/55 sm:top-7 sm:left-7 sm:h-12 sm:w-12"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 2 30 L 2 2 L 30 2" stroke="currentColor" strokeWidth="2" />
                <circle cx="8" cy="8" r="2.5" fill="currentColor" />
              </svg>
              <svg
                className="pointer-events-none absolute top-5 right-5 h-10 w-10 text-amber-300/55 sm:top-7 sm:right-7 sm:h-12 sm:w-12"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 18 2 L 46 2 L 46 30" stroke="currentColor" strokeWidth="2" />
                <circle cx="40" cy="8" r="2.5" fill="currentColor" />
              </svg>
              <svg
                className="pointer-events-none absolute bottom-5 left-5 h-10 w-10 text-amber-300/55 sm:bottom-7 sm:left-7 sm:h-12 sm:w-12"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 2 18 L 2 46 L 30 46" stroke="currentColor" strokeWidth="2" />
                <circle cx="8" cy="40" r="2.5" fill="currentColor" />
              </svg>
              <svg
                className="pointer-events-none absolute right-5 bottom-5 h-10 w-10 text-amber-300/55 sm:right-7 sm:bottom-7 sm:h-12 sm:w-12"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 18 46 L 46 46 L 46 18" stroke="currentColor" strokeWidth="2" />
                <circle cx="40" cy="40" r="2.5" fill="currentColor" />
              </svg>

              {/* Main Invitation Composition */}
              <div className="relative z-10 mx-auto max-w-2xl">
                {/* AS Medical Emblem Seal */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="mx-auto flex w-fit flex-col items-center"
                >
                  <div className="rounded-3xl border border-amber-400/30 bg-[#050915]/90 p-2.5 shadow-[0_0_50px_rgba(244,201,93,0.16)]">
                    <img
                      src="/assets/previews/as-medical-emblem-v2.svg"
                      alt="Amizhtha Sanjeevigal AS Medical Emblem"
                      className="h-24 w-28 object-contain sm:h-32 sm:w-36"
                    />
                  </div>
                </motion.div>

                {/* Header Hierarchy */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.45 }}
                  className="mt-5"
                >
                  <p className="text-base font-extrabold tracking-[0.26em] text-amber-200 uppercase sm:text-xl">
                    AMIZHTHA SANJEEVIGAL
                  </p>
                  <p className="font-mono-tech mt-1.5 text-[11px] font-semibold tracking-[0.32em] text-cyan-300 uppercase sm:text-xs">
                    CORDIALLY INVITES YOU TO
                  </p>

                  <h2
                    id="invitation-heading"
                    className="mt-2.5 text-4xl font-extrabold tracking-tight text-gold-gradient sm:text-6xl"
                  >
                    FRESHERS DAY 2026
                  </h2>
                </motion.div>

                {/* Delicate Animated ECG Heartbeat Divider */}
                <div className="my-5 flex items-center justify-center" aria-hidden="true">
                  <svg viewBox="0 0 360 32" className="h-6 w-60 sm:w-80">
                    <motion.path
                      d="M 0 16 L 125 16 L 138 16 L 146 6 L 154 26 L 164 3 L 174 29 L 182 12 L 190 16 L 360 16"
                      fill="none"
                      stroke="url(#invitePulse)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.25, duration: 1.0, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="invitePulse" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="30%" stopColor="#F4C95D" />
                        <stop offset="70%" stopColor="#22D3EE" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Taglines */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.45 }}
                  className="space-y-2.5"
                >
                  <p className="font-display text-2xl font-semibold text-amber-100 italic sm:text-3xl">
                    New Face, New Beginning
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm font-semibold text-cyan-200 italic sm:text-base">
                    <Stethoscope className="h-4 w-4 text-cyan-300" />
                    <span>Welcome Future Doctors</span>
                  </div>
                </motion.div>

                {/* Date & Organized By Cards */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.45 }}
                  className="mt-7 grid gap-3 text-left sm:grid-cols-2"
                >
                  <div className="flex items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#091126]/90 px-4 py-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-amber-300/80 uppercase">
                        Date
                      </span>
                      <span className="text-sm font-bold text-white sm:text-base">
                        Friday, 18 December 2026
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/30 bg-[#091126]/90 px-4 py-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                      <HeartHandshake className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-cyan-300/80 uppercase">
                        Organized By
                      </span>
                      <span className="text-sm font-bold text-white sm:text-base">
                        Amizhtha Sanjeevigal
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Events & Celebrations Panel */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38, duration: 0.5 }}
                  className="mt-6 rounded-2xl border border-white/15 bg-[#060b19]/90 p-5"
                >
                  <p className="font-mono-tech text-xs font-bold tracking-[0.24em] text-amber-300 uppercase">
                    Events &amp; Celebrations
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {EVENT_OPTIONS.map((ev) => {
                      const Icon = EVENT_ICONS[ev.id];
                      return (
                        <div
                          key={ev.id}
                          className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center"
                        >
                          <span
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15"
                            style={{
                              background: `linear-gradient(135deg, ${ev.accentFrom}2e, ${ev.accentTo}1f)`,
                            }}
                          >
                            <Icon className="h-4 w-4 text-white" />
                          </span>
                          <span className="text-xs font-bold text-slate-100 sm:text-sm">
                            {ev.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Footer & Close Action */}
                <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
                  <span className="font-mono-tech text-xs tracking-widest text-cyan-200 uppercase">
                    {EVENT_INFO.organization} • Future Doctors
                  </span>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/15 px-6 py-2.5 text-xs font-bold tracking-wider text-amber-100 uppercase transition hover:bg-amber-400 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Return to Website
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
