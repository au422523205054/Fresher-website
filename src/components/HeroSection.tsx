import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, ArrowRight, Sparkles, Stethoscope } from 'lucide-react';
import { EVENT_INFO } from '../config/registrationConfig';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLiveOrPassed: boolean;
}

function getCountdown(): CountdownTime {
  const target = new Date(EVENT_INFO.eventDateIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLiveOrPassed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLiveOrPassed: false,
  };
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownTime>(() => getCountdown());
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Mins', value: countdown.minutes },
    { label: 'Secs', value: countdown.seconds },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Clean ambient spotlights (balanced, never messy) */}
      <div className="pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-amber-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Organization + Batch Pill */}
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <span className="tracking-wide uppercase">{EVENT_INFO.organization}</span>
            <span className="text-amber-400/50">•</span>
            <span className="font-mono-tech text-cyan-200">{EVENT_INFO.eventTitle}</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Freshers Day{' '}
            <span className="font-display italic text-gold-gradient">2026</span>
          </h1>

          {/* Taglines */}
          <div className="mt-5 space-y-2">
            <p className="font-display text-2xl font-semibold tracking-wide text-amber-100 italic sm:text-3xl">
              “{EVENT_INFO.mainTagline}”
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-sm font-semibold text-cyan-200">
              <Stethoscope className="h-4 w-4 text-cyan-300" />
              <span>{EVENT_INFO.supportingTagline}</span>
            </div>
          </div>

          {/* Event Date Pill */}
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-300 sm:text-base">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-300">
              <Calendar className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-xs tracking-wider text-slate-400 uppercase">
                Celebration Date
              </span>
              <span className="font-semibold text-white">{EVENT_INFO.eventDateDisplay}</span>
            </div>
          </div>

          {/* Live Countdown */}
          <div className="mt-7">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-widest text-slate-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              <span>
                {countdown.isLiveOrPassed
                  ? 'Celebration Day Has Arrived!'
                  : 'Countdown to Celebration'}
              </span>
            </div>
            <div className="grid max-w-md grid-cols-4 gap-2.5 sm:gap-3">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="glass-panel rounded-2xl px-2 py-3 text-center shadow-lg transition hover:border-amber-400/35"
                >
                  <div className="font-mono-tech text-2xl font-bold tabular-nums text-white sm:text-3xl">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium tracking-wider text-amber-300/80 uppercase">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#register"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_34px_rgba(244,201,93,0.3)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>Register for Freshers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              <span>Explore Events</span>
            </a>
          </div>
        </motion.div>

        {/* Right Interactive Crest Showcase */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            {/* Emblem Stage */}
            <div className="relative flex aspect-[10/9] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050914] p-4">
              <img
                src="/assets/previews/as-medical-emblem-v2.svg"
                alt="Amizhtha Sanjeevigal AS Medical Emblem"
                className="h-full w-full rounded-xl object-contain transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle ECG Ribbon Footer */}
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-xs text-slate-300">
              <span>Preserving AS Identity</span>
              <span className="font-mono-tech text-[11px] tracking-wider text-cyan-300/90 uppercase">
                {EVENT_INFO.eventTitle}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
