import { useState } from 'react';
import { Menu, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { EVENT_INFO, MAX_EVENTS_ALLOWED, type EventId } from '../config/registrationConfig';

interface NavbarProps {
  selectedEvents: EventId[];
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#events', label: 'Events' },
  { href: '#partners', label: 'Media Partners' },
  { href: '#register', label: 'Registration' },
];

export function Navbar({ selectedEvents, onReplayIntro }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#080d1d]/80 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        {/* Brand Identity */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
        >
          <img
            src="/assets/previews/as-medical-emblem-v2.svg"
            alt="AS Crest"
            className="h-9 w-10 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-white">
              {EVENT_INFO.organization}
            </span>
            <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-amber-300/90 uppercase">
              Freshers Day 2026
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay opening logo reveal"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Intro
          </button>

          <a
            href="#register"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 px-4 py-2 text-xs font-bold tracking-wide text-slate-950 shadow-[0_0_24px_rgba(244,201,93,0.35)] transition hover:brightness-105"
          >
            {selectedEvents.length > 0 ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  Pass ({selectedEvents.length}/{MAX_EVENTS_ALLOWED})
                </span>
              </>
            ) : (
              <span>Register Now</span>
            )}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#080d1d]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Replay Intro
            </button>
            <a
              href="#register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2 text-xs font-bold text-slate-950"
            >
              Register ({selectedEvents.length}/{MAX_EVENTS_ALLOWED} Events)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
