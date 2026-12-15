import { useEffect, useState, useCallback, type MouseEvent as ReactMouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface FullScreenInvitationProps {
  open: boolean;
  onClose: () => void;
}

interface InvitationPage {
  id: number;
  src: string;
  alt: string;
}

const INVITATION_PAGES: readonly InvitationPage[] = [
  {
    id: 1,
    src: '/assets/invitation/page-1.png',
    alt: "Magizh Varavu'26 (மகிழ்வரவு'26) — Here's a welcome wrapped in love - AS. Friday, Dec 18, 2026 at 10 AM. Venue: Agathiyar Maaligai Auditorium. Our dearest Tamizhuyir Simizhgal, welcome to Magizh Varavu'26, let your Siddha story flourish.",
  },
  {
    id: 2,
    src: '/assets/invitation/page-2.png',
    alt: 'Presidential Address by Dr. K. Malliga, M.D(S), Principal, G.S.M.C Palayamkottai. Special Address by Dr. S. Sundar Rajan, M.D(S), Head of the Dept, Noi Nadal, G.S.M.C Palayamkottai, and Dr. M. Ganesh Babu, M.D(S), RMO, G.S.M.C Palayamkottai.',
  },
];

// Soft twinkling fairy-light bulbs draped across the burgundy canopy
const FAIRY_BULBS = [
  { x: '7%', y: 26, delay: 0.0, dur: 2.6, size: 7 },
  { x: '15%', y: 42, delay: 0.55, dur: 3.1, size: 6 },
  { x: '24%', y: 51, delay: 1.1, dur: 2.5, size: 7 },
  { x: '34%', y: 48, delay: 0.3, dur: 3.3, size: 6 },
  { x: '45%', y: 36, delay: 0.9, dur: 2.7, size: 7 },
  { x: '56%', y: 34, delay: 0.2, dur: 3.0, size: 6 },
  { x: '67%', y: 46, delay: 0.8, dur: 2.4, size: 7 },
  { x: '77%', y: 50, delay: 1.3, dur: 3.2, size: 6 },
  { x: '86%', y: 40, delay: 0.4, dur: 2.8, size: 7 },
  { x: '94%', y: 24, delay: 1.0, dur: 2.9, size: 6 },
];

// Subtle floating golden particles positioned gracefully around the open book
const GOLDEN_PARTICLES = [
  { top: '14%', left: '5%', size: 4, driftY: -18, driftX: 6, dur: 4.2, delay: 0.1 },
  { top: '24%', left: '93%', size: 5, driftY: -22, driftX: -8, dur: 4.8, delay: 0.6 },
  { top: '38%', left: '3%', size: 3, driftY: -16, driftX: 5, dur: 3.9, delay: 1.1 },
  { top: '44%', left: '96%', size: 4, driftY: -20, driftX: -6, dur: 4.5, delay: 0.4 },
  { top: '58%', left: '6%', size: 5, driftY: -24, driftX: 7, dur: 5.0, delay: 0.8 },
  { top: '66%', left: '92%', size: 3.5, driftY: -18, driftX: -5, dur: 4.1, delay: 1.4 },
  { top: '78%', left: '9%', size: 4, driftY: -20, driftX: 6, dur: 4.6, delay: 0.3 },
  { top: '85%', left: '88%', size: 5, driftY: -22, driftX: -7, dur: 4.4, delay: 0.9 },
  { top: '12%', left: '22%', size: 3, driftY: -14, driftX: 4, dur: 3.7, delay: 1.2 },
  { top: '13%', left: '78%', size: 3.5, driftY: -15, driftX: -4, dur: 4.0, delay: 0.5 },
];

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

function useIsDesktopSpread() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

const mobileFlipVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? 82 : -82,
    x: dir > 0 ? 48 : -48,
    scale: 0.94,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? -82 : 82,
    x: dir > 0 ? -48 : 48,
    scale: 0.94,
  }),
};

export function FullScreenInvitation({ open, onClose }: FullScreenInvitationProps) {
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktopSpread();

  // Mobile single-page book-flip state
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState(1);

  // Desktop 3D paper-curl leaf turn state
  const [desktopTurnDir, setDesktopTurnDir] = useState<1 | -1 | null>(null);
  const [desktopTurnKey, setDesktopTurnKey] = useState(0);

  // Drag & mouse parallax depth motion values
  const dragX = useMotionValue(0);
  const dragRotateY = useTransform(dragX, [-160, 0, 160], [-5.5, 0, 5.5]);

  const mouseNormX = useMotionValue(0);
  const mouseNormY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseNormX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothMouseY = useSpring(mouseNormY, { stiffness: 120, damping: 20, mass: 0.6 });

  const parallaxRotateY = useTransform(smoothMouseX, [-1, 1], [-3.5, 3.5]);
  const parallaxRotateX = useTransform(smoothMouseY, [-1, 1], [3, -3]);
  const auraShiftX = useTransform(smoothMouseX, [-1, 1], [14, -14]);
  const auraShiftY = useTransform(smoothMouseY, [-1, 1], [10, -10]);
  const combinedRotateY = useTransform(
    [dragRotateY, parallaxRotateY],
    ([d, p]: number[]) => d + p
  );

  const flipMobileTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === mobilePageIndex) return;
      setFlipDirection(nextIndex > mobilePageIndex ? 1 : -1);
      setMobilePageIndex(nextIndex);
    },
    [mobilePageIndex]
  );

  const triggerDesktopPageFlip = useCallback((dir: 1 | -1) => {
    setDesktopTurnDir(dir);
    setDesktopTurnKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (open) {
      setMobilePageIndex(0);
      setFlipDirection(1);
      setDesktopTurnDir(null);
      dragX.set(0);
      mouseNormX.set(0);
      mouseNormY.set(0);
    }
  }, [open, dragX, mouseNormX, mouseNormY]);

  // Lock background page scroll cleanly while open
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
      } else if (e.key === 'ArrowRight') {
        if (isDesktop) {
          triggerDesktopPageFlip(1);
        } else {
          flipMobileTo((mobilePageIndex + 1) % INVITATION_PAGES.length);
        }
      } else if (e.key === 'ArrowLeft') {
        if (isDesktop) {
          triggerDesktopPageFlip(-1);
        } else {
          flipMobileTo((mobilePageIndex - 1 + INVITATION_PAGES.length) % INVITATION_PAGES.length);
        }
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
  }, [open, onClose, isDesktop, mobilePageIndex, flipMobileTo, triggerDesktopPageFlip]);

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseNormX.set(Math.max(-1, Math.min(1, nx)));
    mouseNormY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleStageMouseLeave = () => {
    mouseNormX.set(0);
    mouseNormY.set(0);
  };

  const handleDesktopDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -250) {
      triggerDesktopPageFlip(1);
    } else if (info.offset.x > 45 || info.velocity.x > 250) {
      triggerDesktopPageFlip(-1);
    }
  };

  const handleMobileDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -40 || info.velocity.x < -220) {
      flipMobileTo((mobilePageIndex + 1) % INVITATION_PAGES.length);
    } else if (info.offset.x > 40 || info.velocity.x > 220) {
      flipMobileTo((mobilePageIndex - 1 + INVITATION_PAGES.length) % INVITATION_PAGES.length);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="fullscreen-invitation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.42, ease: EASE_LUXURY }}
          role="dialog"
          aria-modal="true"
          aria-label="Magizh Varavu'26 Official Open Book Invitation"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="fixed inset-0 z-50 h-[100dvh] w-screen overscroll-contain overflow-x-hidden overflow-y-auto bg-[#17020d]"
        >
          {/* Burgundy & Golden-Light Animated Stage Backdrop */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
            {/* Deep burgundy-velvet radial layers matching the PDF invitation */}
            <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_15%,rgba(128,16,74,0.68)_0%,rgba(54,5,30,0.9)_52%,rgba(18,2,10,1)_100%)]" />

            {/* Parallax Ambient Magenta-Gold Halo */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: auraShiftX, y: auraShiftY }
              }
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: [0.45, 0.72, 0.45], scale: [0.96, 1.04, 0.96] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.18)_0%,rgba(236,72,153,0.14)_44%,transparent_72%)] blur-3xl"
            />

            {/* Top Canopy Fairy Lights String SVG with subtle shimmer */}
            <motion.svg
              viewBox="0 0 1200 90"
              preserveAspectRatio="none"
              animate={shouldReduceMotion ? undefined : { opacity: [0.75, 0.95, 0.75] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-20 w-full sm:h-24"
            >
              <path
                d="M -20 10 Q 320 75 680 28 T 1220 14"
                fill="none"
                stroke="#F59E0B"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <path
                d="M -20 26 Q 260 4 580 54 T 1220 26"
                fill="none"
                stroke="#FDE68A"
                strokeOpacity="0.38"
                strokeWidth="1.2"
              />
            </motion.svg>

            {/* Soft Twinkling Golden Fairy-Light Orbs */}
            {FAIRY_BULBS.map((bulb, idx) => (
              <motion.span
                key={`bulb-${idx}`}
                animate={
                  shouldReduceMotion
                    ? { opacity: 0.75 }
                    : {
                        opacity: [0.4, 1, 0.55, 0.95, 0.4],
                        scale: [0.88, 1.24, 0.95, 1.18, 0.88],
                      }
                }
                transition={{
                  duration: bulb.dur,
                  delay: bulb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-amber-200"
                style={{
                  left: bulb.x,
                  top: bulb.y,
                  width: bulb.size,
                  height: bulb.size,
                  boxShadow: '0 0 16px 4px rgba(251, 191, 36, 0.68)',
                }}
              />
            ))}

            {/* Subtle Floating Golden Dust Particles Around the Book */}
            {!shouldReduceMotion &&
              GOLDEN_PARTICLES.map((p, idx) => (
                <motion.span
                  key={`particle-${idx}`}
                  animate={{
                    opacity: [0.15, 0.85, 0.15],
                    y: [0, p.driftY, 0],
                    x: [0, p.driftX, 0],
                    scale: [0.85, 1.25, 0.85],
                  }}
                  transition={{
                    duration: p.dur,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full bg-amber-200 will-change-transform"
                  style={{
                    top: p.top,
                    left: p.left,
                    width: p.size,
                    height: p.size,
                    boxShadow: '0 0 12px 2px rgba(253, 230, 138, 0.65)',
                  }}
                />
              ))}
          </div>

          {/* Minimal Top Header: Shimmering Title Badge + Close Button */}
          <div className="sticky top-0 z-40 flex items-center justify-between px-4 pt-3 pb-2 sm:px-6 sm:pt-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-amber-300/40 bg-[#2a0518]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase shadow-lg backdrop-blur-md"
            >
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-amber-200/25 to-transparent"
                />
              )}
              <Sparkles className="relative z-10 h-3.5 w-3.5 text-amber-300" />
              <span className="relative z-10">Magizh Varavu&apos;26</span>
            </motion.div>

            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close invitation"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/45 bg-[#2a0518]/90 px-4 py-2 text-xs font-bold tracking-wider text-amber-100 uppercase shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-amber-200 hover:bg-amber-300 hover:text-[#240314] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </motion.button>
          </div>

          {/* Book Stage */}
          <div className="relative z-10 flex min-h-[calc(100dvh-64px)] flex-col items-center justify-center px-3 pt-1 pb-6 sm:px-8 sm:pb-8">
            {isDesktop ? (
              /* DESKTOP: Realistic Open Two-Page Book (Page 1 LEFT + Center Spine + Page 2 RIGHT) */
              <motion.div
                data-testid="open-book-spread"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.86, y: 26 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: 12 }
                }
                transition={{ duration: 0.78, ease: EASE_LUXURY }}
                style={{
                  perspective: 2200,
                  rotateY: shouldReduceMotion ? 0 : combinedRotateY,
                  rotateX: shouldReduceMotion ? 0 : parallaxRotateX,
                  transformStyle: 'preserve-3d',
                }}
                drag={shouldReduceMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.08}
                onDragEnd={handleDesktopDragEnd}
                className="relative cursor-grab select-none active:cursor-grabbing"
              >
                {/* Final Golden Glow Bloom when both pages settle fully open */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{
                      opacity: [0, 0.85, 0.38],
                      scale: [0.88, 1.04, 1],
                    }}
                    transition={{ duration: 1.9, delay: 0.72, ease: EASE_LUXURY }}
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-[34px] bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.34)_0%,rgba(244,114,182,0.16)_52%,transparent_78%)] blur-2xl"
                  />
                )}

                {/* Hardcover Burgundy-Gold Outer Book Binding */}
                <div className="relative rounded-[22px] border border-amber-300/45 bg-gradient-to-b from-[#3d0823] via-[#240314] to-[#1a020e] p-2.5 shadow-[0_32px_95px_rgba(0,0,0,0.9),0_0_65px_rgba(245,158,11,0.2)] lg:p-3.5">
                  {/* Gentle Golden Shimmer on Outer Decorative Border */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.22, 0.58, 0.22] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-1.5 rounded-[18px] border border-amber-300/45 shadow-[inset_0_0_18px_rgba(251,191,36,0.16)]"
                    />
                  )}

                  {/* Open Spread Surface */}
                  <div className="relative flex items-stretch overflow-hidden rounded-[12px] bg-[#1b0310] shadow-[inset_0_0_24px_rgba(0,0,0,0.75)]">
                    {/* Left Paper Thickness Edge */}
                    <div
                      aria-hidden="true"
                      className="w-1.5 shrink-0 bg-[repeating-linear-gradient(to_right,rgba(253,230,138,0.35)_0px,rgba(253,230,138,0.12)_1px,rgba(45,6,26,0.9)_2px)]"
                    />

                    {/* LEFT PAGE (Page 1) — natural 3D book-opening curl */}
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? false
                          : { rotateY: 46, opacity: 0.25 }
                      }
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.92, delay: 0.08, ease: EASE_LUXURY }}
                      onClick={() => triggerDesktopPageFlip(-1)}
                      style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                      className="relative overflow-hidden bg-[#290417]"
                    >
                      <img
                        src={INVITATION_PAGES[0].src}
                        alt={INVITATION_PAGES[0].alt}
                        draggable={false}
                        className="block h-[min(74dvh,690px)] w-auto object-contain"
                      />
                      {/* Realistic Page Curvature & Inner Spine Shadow on Right Edge */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/55 via-black/18 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-10 w-8 bg-gradient-to-r from-transparent via-amber-100/[0.06] to-transparent"
                      />
                      {/* Gentle Golden Shimmer Accent over Upper Heading & Decorations */}
                      {!shouldReduceMotion && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ opacity: [0.05, 0.22, 0.05] }}
                          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute inset-x-6 top-[22%] h-24 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.35)_0%,transparent_70%)] mix-blend-screen blur-xl"
                        />
                      )}
                    </motion.div>

                    {/* REALISTIC CENTER BOOK SPINE / GUTTER */}
                    <div
                      aria-hidden="true"
                      className="relative z-20 w-4 shrink-0 bg-gradient-to-r from-[#12020a] via-[#3f0925] to-[#12020a] shadow-[inset_0_0_12px_rgba(0,0,0,0.9)]"
                    >
                      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-amber-300/50 via-amber-200/20 to-amber-300/50" />
                      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-b from-amber-300/45 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-t from-amber-300/45 to-transparent" />
                    </div>

                    {/* RIGHT PAGE (Page 2) — natural 3D book-opening curl */}
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? false
                          : { rotateY: -46, opacity: 0.25 }
                      }
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.92, delay: 0.14, ease: EASE_LUXURY }}
                      onClick={() => triggerDesktopPageFlip(1)}
                      style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                      className="relative overflow-hidden bg-[#290417]"
                    >
                      <img
                        src={INVITATION_PAGES[1].src}
                        alt={INVITATION_PAGES[1].alt}
                        draggable={false}
                        className="block h-[min(74dvh,690px)] w-auto object-contain"
                      />
                      {/* Realistic Page Curvature & Inner Spine Shadow on Left Edge */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/55 via-black/18 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-10 w-8 bg-gradient-to-l from-transparent via-amber-100/[0.06] to-transparent"
                      />
                      {/* Gentle Golden Shimmer Accent over Page 2 Address Headings */}
                      {!shouldReduceMotion && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ opacity: [0.05, 0.2, 0.05] }}
                          transition={{
                            duration: 5.2,
                            delay: 0.8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute inset-x-8 top-[18%] h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.28)_0%,transparent_72%)] mix-blend-screen blur-xl"
                        />
                      )}
                    </motion.div>

                    {/* Right Paper Thickness Edge */}
                    <div
                      aria-hidden="true"
                      className="w-1.5 shrink-0 bg-[repeating-linear-gradient(to_left,rgba(253,230,138,0.35)_0px,rgba(253,230,138,0.12)_1px,rgba(45,6,26,0.9)_2px)]"
                    />

                    {/* Continuous Gentle Golden Light Sweep Across Both Pages */}
                    {!shouldReduceMotion && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: '-120%', opacity: 0 }}
                        animate={{
                          x: ['-120%', '160%'],
                          opacity: [0, 0.7, 0.7, 0],
                        }}
                        transition={{
                          duration: 2.8,
                          delay: 0.85,
                          repeat: Infinity,
                          repeatDelay: 5.5,
                          ease: 'easeInOut',
                        }}
                        className="pointer-events-none absolute inset-y-0 z-20 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/20 to-transparent mix-blend-screen"
                      />
                    )}

                    {/* Realistic 3D Paper Curl & Shadow Turn on Drag / Click / Arrow */}
                    <AnimatePresence>
                      {desktopTurnDir !== null && !shouldReduceMotion && (
                        <motion.div
                          key={`leaf-turn-${desktopTurnKey}`}
                          aria-hidden="true"
                          initial={{
                            rotateY: desktopTurnDir > 0 ? 0 : -180,
                            opacity: 0.9,
                          }}
                          animate={{
                            rotateY: desktopTurnDir > 0 ? -180 : 0,
                            opacity: [0.9, 0.95, 0],
                          }}
                          transition={{ duration: 0.78, ease: EASE_LUXURY }}
                          onAnimationComplete={() => setDesktopTurnDir(null)}
                          style={{
                            transformOrigin: 'left center',
                            transformStyle: 'preserve-3d',
                          }}
                          className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[calc(50%-8px)] overflow-hidden rounded-r-xl border border-amber-300/40 bg-gradient-to-r from-[#240314]/80 via-amber-200/25 to-[#3d0823]/90 shadow-[-16px_0_38px_rgba(0,0,0,0.65),0_0_30px_rgba(251,191,36,0.25)] backdrop-blur-[1px]"
                        >
                          {/* Curved Paper Highlight */}
                          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/50 via-transparent to-amber-100/20" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Subtle Golden Book Ribbon Bookmark */}
                <div aria-hidden="true" className="pointer-events-none mx-auto flex justify-center">
                  <div className="h-5 w-4 rounded-b-sm bg-gradient-to-b from-amber-400/80 to-amber-600/85 shadow-md" />
                </div>

                <p className="mt-1 text-center text-[11px] tracking-wide text-amber-200/65">
                  Move cursor for depth • Drag or click either page to turn
                </p>
              </motion.div>
            ) : (
              /* MOBILE: Single-Page 3D Book-Flip Layout (Swipe / Drag / Edge Tap) */
              <motion.div
                data-testid="mobile-book-flip"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.65, ease: EASE_LUXURY }}
                className="relative flex w-full max-w-sm flex-col items-center"
                style={{ perspective: 1600 }}
              >
                {/* Final Golden Glow on Mobile Open */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: [0, 0.75, 0.35], scale: [0.9, 1.04, 1] }}
                    transition={{ duration: 1.8, delay: 0.55, ease: EASE_LUXURY }}
                    className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] bg-[radial-gradient(circle,rgba(251,191,36,0.3)_0%,rgba(244,114,182,0.14)_55%,transparent_78%)] blur-2xl"
                  />
                )}

                <div className="relative w-full rounded-[18px] border border-amber-300/45 bg-gradient-to-b from-[#3d0823] via-[#240314] to-[#1a020e] p-2 shadow-[0_24px_75px_rgba(0,0,0,0.88),0_0_45px_rgba(245,158,11,0.18)]">
                  <div className="relative flex items-stretch overflow-hidden rounded-[12px] bg-[#240314]">
                    {/* Left Spine Edge for Realistic Single-Page Book Feel */}
                    <div
                      aria-hidden="true"
                      className="w-2.5 shrink-0 bg-gradient-to-r from-[#12020a] via-[#3f0925] to-[#1a0310] shadow-[inset_-2px_0_8px_rgba(0,0,0,0.8)]"
                    >
                      <div className="h-full w-px bg-amber-300/30" />
                    </div>

                    <div className="relative flex-1 overflow-hidden">
                      <AnimatePresence mode="wait" custom={flipDirection}>
                        <motion.div
                          key={INVITATION_PAGES[mobilePageIndex].id}
                          custom={flipDirection}
                          variants={shouldReduceMotion ? undefined : mobileFlipVariants}
                          initial={shouldReduceMotion ? { opacity: 0 } : 'enter'}
                          animate={shouldReduceMotion ? { opacity: 1 } : 'center'}
                          exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                          transition={{
                            duration: shouldReduceMotion ? 0.2 : 0.58,
                            ease: EASE_LUXURY,
                          }}
                          drag={shouldReduceMotion ? false : 'x'}
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.2}
                          onDragEnd={handleMobileDragEnd}
                          onClick={() =>
                            flipMobileTo((mobilePageIndex + 1) % INVITATION_PAGES.length)
                          }
                          style={{
                            transformOrigin: 'left center',
                            transformStyle: 'preserve-3d',
                          }}
                          className="relative cursor-pointer select-none"
                        >
                          <img
                            src={INVITATION_PAGES[mobilePageIndex].src}
                            alt={INVITATION_PAGES[mobilePageIndex].alt}
                            draggable={false}
                            className="block max-h-[72dvh] w-full object-contain"
                          />
                          {/* Inner spine shadow */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/45 to-transparent"
                          />
                          {/* Mobile Golden Light Sweep */}
                          {!shouldReduceMotion && (
                            <motion.div
                              aria-hidden="true"
                              animate={{ x: ['-120%', '160%'], opacity: [0, 0.6, 0] }}
                              transition={{
                                duration: 2.6,
                                delay: 0.7,
                                repeat: Infinity,
                                repeatDelay: 5,
                                ease: 'easeInOut',
                              }}
                              className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/20 to-transparent mix-blend-screen"
                            />
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Right Paper Stack Edge */}
                    <div
                      aria-hidden="true"
                      className="w-1 shrink-0 bg-[repeating-linear-gradient(to_left,rgba(253,230,138,0.32)_0px,rgba(45,6,26,0.9)_2px)]"
                    />
                  </div>
                </div>

                {/* Subtle Page Indicator Dots */}
                <div className="mt-4 flex items-center justify-center gap-2" aria-hidden="true">
                  {INVITATION_PAGES.map((p, idx) => (
                    <span
                      key={p.id}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === mobilePageIndex
                          ? 'w-6 bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                          : 'w-2 bg-amber-200/35'
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-2 text-center text-[11px] tracking-wide text-amber-200/70">
                  Swipe or tap page to flip
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
