import { motion, useReducedMotion } from 'framer-motion';

interface PartnerItem {
  id: string;
  name: string;
  subtitle: string;
  logoSrc: string;
  displayMode: 'raster-crop' | 'svg-contain' | 'exact-preserve';
  accentClass: string;
  description: string;
}

const PARTNERS: PartnerItem[] = [
  {
    id: 'infinix-aura',
    name: 'INFINIX AURA',
    subtitle: 'Official Media Partner',
    logoSrc: '/assets/originals/infinix-aura-original.jpeg',
    displayMode: 'raster-crop',
    accentClass: 'from-cyan-400/20 via-indigo-500/15 to-fuchsia-500/20 border-cyan-400/30',
    description:
      'Futuristic infinity-inspired visual identity bridging luminous motion, celebration energy, and digital storytelling.',
  },
  {
    id: 'aura',
    name: 'AURA',
    subtitle: 'Official Media Partner',
    logoSrc: '/assets/previews/aura-redesign.svg',
    displayMode: 'svg-contain',
    accentClass: 'from-amber-400/20 via-slate-400/10 to-white/10 border-amber-400/30',
    description:
      'Minimal, refined, and timeless brand aesthetic capturing the essence of Freshers Day 2026.',
  },
  {
    id: 'amizhtha-sanjeevigal-partner',
    name: 'Amizhtha Sanjeevigal',
    subtitle: 'Featured Crest',
    logoSrc: '/assets/partners/amizhtha-partner-crest.jpg',
    displayMode: 'svg-contain',
    accentClass: 'from-amber-400/20 via-cyan-500/10 to-indigo-500/15 border-amber-400/35',
    description:
      'Celebrating unity, heritage, and the shared spirit of Freshers Day 2026.',
  },
];

export function MediaPartnersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="partners" className="relative py-20 sm:py-28">
      {/* Section atmospheric halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 mx-auto h-96 max-w-4xl -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12)_0%,rgba(34,211,238,0.06)_45%,transparent_75%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center md:text-left">
          <span className="font-mono-tech inline-block rounded-full border border-fuchsia-400/25 bg-fuchsia-400/10 px-3.5 py-1 text-xs tracking-[0.2em] text-fuchsia-200 uppercase">
            Media Partners
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Powered by{' '}
            <span className="font-display italic text-aura-gradient">Creative Vision</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300 sm:text-base md:mx-0">
            Celebrating our official Media Partners supporting Freshers Day 2026.
          </p>
        </div>

        {/* Balanced 3-Card Layout */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PARTNERS.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`glass-panel group relative flex flex-col items-center overflow-hidden rounded-3xl border bg-gradient-to-br p-7 text-center transition-transform duration-300 hover:-translate-y-1 ${partner.accentClass}`}
            >
              <span className="font-mono-tech block text-[11px] tracking-widest text-slate-300 uppercase">
                {partner.subtitle}
              </span>

              <div className="mt-6 flex h-44 w-44 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#050811] shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]">
                <img
                  src={partner.logoSrc}
                  alt={`${partner.name} logo`}
                  className={
                    partner.displayMode === 'raster-crop'
                      ? 'h-full w-full scale-[1.32] rounded-full object-cover'
                      : 'h-full w-full rounded-full object-contain p-1'
                  }
                />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold tracking-wider text-white">
                {partner.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{partner.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
