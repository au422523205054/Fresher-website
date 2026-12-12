import { EVENT_INFO } from '../config/registrationConfig';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-[#040712]/95 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-xl font-bold text-gold-gradient">
            {EVENT_INFO.organization} — {EVENT_INFO.eventTitle}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {EVENT_INFO.mainTagline} • {EVENT_INFO.supportingTagline} • {EVENT_INFO.eventDateDisplay}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={onReplayIntro}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-slate-300 transition hover:border-amber-400/40 hover:text-white"
          >
            Replay Intro
          </button>
        </div>
      </div>
    </footer>
  );
}
