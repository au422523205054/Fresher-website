import { motion, useReducedMotion } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';

interface InvitationTriggerProps {
  onOpenInvitation: () => void;
}

export function InvitationTrigger({ onOpenInvitation }: InvitationTriggerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="-mt-10 pb-20 sm:-mt-14 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.button
          type="button"
          onClick={onOpenInvitation}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl border border-amber-400/45 bg-gradient-to-r from-[#131d38] via-[#192647] to-[#131d38] px-7 py-4 text-sm font-bold tracking-wide text-amber-100 shadow-[0_14px_45px_rgba(244,201,93,0.2)] transition-colors hover:border-amber-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-9 sm:py-4 sm:text-base"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-300/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <MailOpen className="h-5 w-5 text-amber-300 transition-transform duration-300 group-hover:-rotate-6" />
          <span>Click Here to View Invitation</span>
          <Sparkles className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />
        </motion.button>
      </div>
    </div>
  );
}
