import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, HeartHandshake } from 'lucide-react';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 lg:grid-cols-12"
        >
          {/* Left Batch Crest Visual */}
          <div className="lg:col-span-5">
            <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-5 shadow-2xl">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-mono-tech tracking-widest text-amber-300 uppercase">
                  Medical Crest
                </span>
                <span className="font-mono-tech rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] text-cyan-200">
                  Freshers 2026
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#050812] p-3">
                <img
                  src="/assets/previews/amizhtha-crest-clean.svg"
                  alt="Amizhtha Sanjeevigal Medical Crest"
                  className="aspect-square w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-center text-xs text-slate-400">
                Amizhtha Sanjeevigal Medical Crest
              </p>
            </div>
          </div>

          {/* Right Manifesto Content (Exact Required Text) */}
          <div className="lg:col-span-7">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10">
              <span className="font-mono-tech inline-block rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs tracking-[0.2em] text-cyan-300 uppercase">
                About Us
              </span>

              <h2 className="mt-4 font-display text-3xl font-bold text-gold-gradient sm:text-4xl">
                Welcome to Freshers Party ! 🎉
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                <p>
                  Amizhtha Sanjeevigal proudly presents a special Freshers Celebration to welcome our
                  new students with joy, excitement, and unforgettable memories.
                </p>
                <p className="text-slate-300">
                  Our aim is to create a friendly and energetic atmosphere where freshers can connect
                  with new friends, showcase their talents, participate in exciting activities, and
                  enjoy their college journey.
                </p>
                <p className="font-medium text-cyan-100">
                  Join us for a day filled with fun, entertainment, laughter, and wonderful
                  memories!
                </p>
              </div>

              {/* Event Metadata Highlights */}
              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <span className="block text-xs tracking-wider text-amber-200/75 uppercase">
                      Event Date
                    </span>
                    <span className="font-semibold text-white">Friday, 18th December 2026</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                  <div>
                    <span className="block text-xs tracking-wider text-cyan-200/75 uppercase">
                      Organized By
                    </span>
                    <span className="font-semibold text-white">Amizhtha Sanjeevigal</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-display text-2xl font-semibold text-white italic">
                  Let&apos;s Celebrate New Beginnings Together! ❤️
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
