export function BackgroundAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layered multi-tone atmospheric gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(244,201,93,0.12)_0%,rgba(30,58,138,0.16)_38%,rgba(4,7,18,0)_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_92%_35%,rgba(34,211,238,0.08)_0%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(75%_55%_at_8%_72%,rgba(168,85,247,0.07)_0%,transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_50%_at_50%_105%,rgba(244,201,93,0.09)_0%,transparent_70%)]" />

      {/* Subtle architectural dot matrix */}
      <div className="bg-gala-grid absolute inset-0 opacity-85" />

      {/* Tasteful medical-inspired vector blueprint (ultra-low opacity, zero clutter) */}
      <svg
        className="absolute -top-24 -right-24 h-[620px] w-[620px] text-amber-300/[0.045]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="135" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="90" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="2 6" />
        <path d="M 200 10 L 200 390 M 10 200 L 390 200" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      {/* Subtle molecular hexagonal lattice accent (bottom-left) */}
      <svg
        className="absolute bottom-12 -left-16 h-[420px] w-[420px] text-cyan-300/[0.04]"
        viewBox="0 0 300 300"
        fill="none"
      >
        <polygon
          points="150,30 220,70 220,150 150,190 80,150 80,70"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <polygon
          points="220,150 290,190 290,270 220,310 150,270 150,190"
          stroke="#F4C95D"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <circle cx="150" cy="30" r="3" fill="currentColor" />
        <circle cx="220" cy="150" r="3" fill="currentColor" />
        <circle cx="80" cy="150" r="3" fill="currentColor" />
      </svg>

      {/* Delicate horizontal ECG telemetry watermark */}
      <svg
        className="absolute top-1/2 inset-x-0 w-full -translate-y-1/2 text-cyan-300/[0.035]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M 0 60 L 520 60 L 548 60 L 564 34 L 580 88 L 598 18 L 616 98 L 634 48 L 648 60 L 820 60 L 842 46 L 858 76 L 874 26 L 892 92 L 908 60 L 1440 60"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function SectionDivider({ accent = 'gold' }: { accent?: 'gold' | 'cyan' }) {
  return (
    <div aria-hidden="true" className="relative z-10 mx-auto max-w-5xl px-6">
      <div className="flex items-center justify-center gap-3">
        <div
          className={`h-px flex-1 bg-gradient-to-r from-transparent ${
            accent === 'gold' ? 'to-amber-400/35' : 'to-cyan-400/35'
          }`}
        />
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full border ${
            accent === 'gold'
              ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
              : 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor">
            <rect x="6.75" y="2.5" width="2.5" height="11" rx="0.75" />
            <rect x="2.5" y="6.75" width="11" height="2.5" rx="0.75" />
          </svg>
        </span>
        <div
          className={`h-px flex-1 bg-gradient-to-l from-transparent ${
            accent === 'gold' ? 'to-amber-400/35' : 'to-cyan-400/35'
          }`}
        />
      </div>
    </div>
  );
}
