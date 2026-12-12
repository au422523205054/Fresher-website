import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Lock, ArrowDownRight } from 'lucide-react';
import {
  EVENT_OPTIONS,
  MAX_EVENTS_ALLOWED,
  type EventId,
} from '../config/registrationConfig';

interface EventsSectionProps {
  selectedEvents: EventId[];
  onToggleEvent: (eventId: EventId) => void;
}

function EventVisual({
  eventId,
  active,
  reduceMotion,
}: {
  eventId: EventId;
  active: boolean;
  reduceMotion: boolean | null;
}) {
  if (eventId === 'Dance') {
    return (
      <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border border-rose-400/20 bg-gradient-to-br from-rose-500/10 via-[#091024] to-orange-500/10">
        {/* Flowing stage ribbons */}
        <motion.svg
          viewBox="0 0 260 110"
          className="h-full w-full"
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : active
                ? { y: [-2, 3, -2], rotate: [-0.8, 0.8, -0.8] }
                : { y: [0, -2, 0] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="danceRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#FB923C" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path
            d="M 10 82 C 65 24, 115 98, 175 34 C 204 4, 232 42, 252 24"
            fill="none"
            stroke="url(#danceRibbon)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 18 92 C 80 42, 130 104, 195 50 C 218 32, 238 56, 252 44"
            fill="none"
            stroke="#FDBA74"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Stylized leaping dancer silhouette */}
          <circle cx="130" cy="26" r="6.5" fill="#FFE4E6" />
          <path
            d="M 102 42 C 114 34, 124 38, 130 42 C 142 36, 154 28, 162 20 M 130 42 L 126 62 L 106 84 M 126 62 L 148 80"
            fill="none"
            stroke="#FDA4AF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Spotlight floor glow */}
          <ellipse cx="130" cy="96" rx="46" ry="5" fill="#F43F5E" fillOpacity="0.28" />
        </motion.svg>
      </div>
    );
  }

  if (eventId === 'Singing') {
    const waveHeights = [0.35, 0.72, 0.5, 0.95, 0.65, 1, 0.58, 0.85, 0.42];
    return (
      <div className="relative flex h-28 w-full items-center justify-between overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-500/10 via-[#091024] to-indigo-500/15 px-5">
        {/* Microphone + Music Notes */}
        <svg viewBox="0 0 90 90" className="h-20 w-20 shrink-0" aria-hidden="true">
          <rect x="36" y="16" width="18" height="30" rx="9" fill="#38BDF8" fillOpacity="0.28" stroke="#7DD3FC" strokeWidth="2.2" />
          <path d="M 28 38 C 28 50, 62 50, 62 38" fill="none" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="45" y1="48" x2="45" y2="66" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="34" y1="66" x2="56" y2="66" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
          {/* Musical notes */}
          <path d="M 68 24 L 68 12 L 77 10 L 77 21" fill="none" stroke="#A5B4FC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="65.5" cy="24" r="2.6" fill="#A5B4FC" />
          <circle cx="74.5" cy="21" r="2.6" fill="#A5B4FC" />
        </svg>

        {/* Animated Sound-Wave Equalizer */}
        <div className="flex h-14 flex-1 items-center justify-center gap-1.5" aria-hidden="true">
          {waveHeights.map((ratio, idx) => (
            <motion.span
              key={idx}
              animate={
                reduceMotion
                  ? { scaleY: ratio * 0.65 }
                  : {
                      scaleY: active
                        ? [ratio * 0.35, ratio, ratio * 0.45]
                        : [ratio * 0.45, ratio * 0.72, ratio * 0.45],
                    }
              }
              transition={{
                duration: 0.85 + idx * 0.08,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              className="h-full w-1.5 origin-center rounded-full bg-gradient-to-t from-sky-400 to-indigo-300"
            />
          ))}
        </div>
      </div>
    );
  }

  if (eventId === 'Games') {
    return (
      <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 via-[#091024] to-cyan-500/10">
        <motion.svg
          viewBox="0 0 240 110"
          className="h-full w-full"
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : active
                ? { y: [-3, 2, -3], rotate: [-1.5, 1.5, -1.5] }
                : { y: [0, -2, 0] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Left Playful Die */}
          <g transform="translate(56, 30) rotate(-10)">
            <rect x="0" y="0" width="38" height="38" rx="9" fill="#064E3B" fillOpacity="0.65" stroke="#34D399" strokeWidth="2.2" />
            <circle cx="11" cy="11" r="2.8" fill="#A7F3D0" />
            <circle cx="27" cy="11" r="2.8" fill="#A7F3D0" />
            <circle cx="19" cy="19" r="2.8" fill="#A7F3D0" />
            <circle cx="11" cy="27" r="2.8" fill="#A7F3D0" />
            <circle cx="27" cy="27" r="2.8" fill="#A7F3D0" />
          </g>
          {/* Center Trophy Crest */}
          <g transform="translate(120, 56)">
            <path d="M -16 -26 L 16 -26 L 12 -4 C 10 6, -10 6, -12 -4 Z" fill="#22D3EE" fillOpacity="0.25" stroke="#67E8F9" strokeWidth="2.2" />
            <path d="M -16 -22 C -24 -22, -24 -10, -14 -10 M 16 -22 C 24 -22, 24 -10, 14 -10" fill="none" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="3" x2="0" y2="16" stroke="#34D399" strokeWidth="2.5" />
            <rect x="-12" y="16" width="24" height="5" rx="2" fill="#34D399" />
          </g>
          {/* Right Controller / Spark Nodes */}
          <g transform="translate(154, 34) rotate(8)">
            <rect x="0" y="0" width="42" height="30" rx="12" fill="#0E7490" fillOpacity="0.45" stroke="#22D3EE" strokeWidth="2" />
            <path d="M 12 10 L 12 20 M 7 15 L 17 15" stroke="#CCFBF1" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="29" cy="12" r="2.2" fill="#34D399" />
            <circle cx="33" cy="18" r="2.2" fill="#FDE047" />
          </g>
        </motion.svg>
      </div>
    );
  }

  // Other Activities
  return (
    <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-500/12 via-[#091024] to-yellow-500/10">
      <motion.svg
        viewBox="0 0 240 110"
        className="h-full w-full"
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : active
              ? { y: [-2, 3, -2], scale: [1, 1.03, 1] }
              : { y: [0, -2, 0] }
        }
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Central Radiant Star Prism */}
        <circle cx="120" cy="55" r="34" fill="none" stroke="#F4C95D" strokeOpacity="0.28" strokeDasharray="3 5" strokeWidth="1.4" />
        <path
          d="M 120 22 L 127 44 L 150 51 L 127 58 L 120 80 L 113 58 L 90 51 L 113 44 Z"
          fill="#F4C95D"
          fillOpacity="0.25"
          stroke="#FDE68A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Orbiting Creative Sparks & Theatre Masks / Palette Motifs */}
        <circle cx="62" cy="36" r="4" fill="#FBBF24" fillOpacity="0.7" />
        <circle cx="180" cy="32" r="3" fill="#38BDF8" fillOpacity="0.75" />
        <circle cx="174" cy="80" r="4.5" fill="#F4C95D" fillOpacity="0.65" />
        <circle cx="68" cy="78" r="3" fill="#F472B6" fillOpacity="0.7" />
        <path d="M 48 56 Q 120 96 192 56" fill="none" stroke="#FDE68A" strokeOpacity="0.3" strokeWidth="1.5" />
      </motion.svg>
    </div>
  );
}

export function EventsSection({ selectedEvents, onToggleEvent }: EventsSectionProps) {
  const [focusedEvent, setFocusedEvent] = useState<EventId>('Dance');
  const shouldReduceMotion = useReducedMotion();
  const maxReached = selectedEvents.length >= MAX_EVENTS_ALLOWED;

  return (
    <section id="events" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Live Selection Status */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech inline-block rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 text-xs tracking-[0.2em] text-cyan-300 uppercase">
              Stage Lineup
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Explore the <span className="font-display italic text-gold-gradient">Events</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Pick up to two events you&apos;d love to participate in — your selections sync directly
              with your Freshers registration pass.
            </p>
          </div>

          <div className="glass-panel flex items-center gap-3 self-start rounded-2xl px-4 py-3 md:self-auto">
            <div>
              <span className="block text-[11px] tracking-wider text-slate-400 uppercase">
                Event Selection
              </span>
              <span className="font-mono-tech text-sm font-bold text-white">
                {selectedEvents.length} / {MAX_EVENTS_ALLOWED} Selected
              </span>
            </div>
            <a
              href="#register"
              className="inline-flex items-center gap-1 rounded-xl bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/25"
            >
              <span>Go to Form</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Balanced 2x2 Grid for the 4 Events */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {EVENT_OPTIONS.map((event, idx) => {
            const isSelected = selectedEvents.includes(event.id);
            const isDisabled = !isSelected && maxReached;
            const isFocused = focusedEvent === event.id;

            return (
              <motion.article
                key={event.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                onMouseEnter={() => setFocusedEvent(event.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? 'border-amber-400/65 bg-gradient-to-br from-[#131d38] to-[#0a1022] shadow-[0_14px_45px_rgba(244,201,93,0.18)]'
                    : isDisabled
                      ? 'border-white/5 bg-[#090e1c]/60 opacity-60'
                      : 'border-white/10 bg-[#0b1224]/85 hover:-translate-y-1 hover:border-white/25'
                }`}
              >
                {/* Accent Aura Strip */}
                <div
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                  style={{
                    background: `radial-gradient(circle, ${event.accentFrom}, ${event.accentTo})`,
                  }}
                />

                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                    <span className="font-mono-tech rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
                      {event.badge}
                    </span>
                  </div>

                  {/* Unique Event-Specific Animated Illustration */}
                  <EventVisual
                    eventId={event.id}
                    active={isFocused || isSelected}
                    reduceMotion={shouldReduceMotion}
                  />

                  <p className="mt-4 text-sm text-slate-300">{event.tagline}</p>
                </div>

                {/* Action Button */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() => onToggleEvent(event.id)}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                        : isDisabled
                          ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-400'
                          : 'border border-white/15 bg-white/5 text-white hover:border-amber-400/50 hover:bg-amber-400/10'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Selected — Click to Remove</span>
                      </>
                    ) : isDisabled ? (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Max 2 Events Reached</span>
                      </>
                    ) : (
                      <span>Select {event.title}</span>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Friendly Live Rule Notice */}
        {maxReached && (
          <p className="mt-5 text-center text-xs font-medium text-amber-300">
            You&apos;ve selected the maximum of 2 events ({selectedEvents.join(' & ')}). Remove one
            anytime to swap!
          </p>
        )}
      </div>
    </section>
  );
}
