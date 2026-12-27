import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ShinyText from './ShinyText';
import dishPaneerParatha from '../assets/images/real/dish-paneer-paratha.jpg';
import dish3 from '../assets/images/dish-3.jpg';
import dishEggMasala from '../assets/images/real/dish-egg-masala.jpg';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';

const LUXURY_EASE = [0.16, 1, 0.3, 1];
const COURSES = [
  { src: dishPaneerParatha, label: 'Artisanal Breads' },
  { src: dish3, label: 'Royal Curries' },
  { src: dishEggMasala, label: 'Shakti Swaad Specials' },
];

/**
 * Luxury fine-dining table preloader:
 * Cycles through signature courses on a porcelain & gold charger plate
 * flanked by silverware, then parts open like grand dining doors.
 */
export default function DiningPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = 'hidden';

    const totalDuration = shouldReduceMotion ? 350 : 2500;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(pct);
      if (elapsed < totalDuration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [visible, shouldReduceMotion]);

  const courseIndex = progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const currentCourse = COURSES[courseIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Preparing Shakti Heritage Inn experience"
          role="status"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
        >
          {/* Left Split Architectural Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{
              x: '-100%',
              transition: { duration: 0.9, ease: LUXURY_EASE },
            }}
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#18120E]"
          >
            <img
              src={restaurantMain}
              alt=""
              aria-hidden="true"
              className="w-[200%] max-w-none h-full object-cover opacity-15 blur-[3px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#140E0B]/95 to-[#1C1410]/85" />
          </motion.div>

          {/* Right Split Architectural Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{
              x: '100%',
              transition: { duration: 0.9, ease: LUXURY_EASE },
            }}
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#18120E]"
          >
            <img
              src={restaurantMain}
              alt=""
              aria-hidden="true"
              className="w-[200%] max-w-none -translate-x-1/2 h-full object-cover opacity-15 blur-[3px]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#140E0B]/95 to-[#1C1410]/85" />
          </motion.div>

          {/* Warm Candlelight Radial Ambient Glow */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,174,59,0.22)_0%,rgba(185,102,73,0.1)_38%,transparent_68%)]"
          />

          {/* Center Fine-Dining Table Setting */}
          <motion.div
            exit={{
              opacity: 0,
              scale: 0.94,
              transition: { duration: 0.35, ease: 'easeOut' },
            }}
            className="relative z-20 flex flex-col items-center text-center px-6"
          >
            {/* Table Setting: Fork + Porcelain Charger Plate + Knife */}
            <div className="relative flex items-center justify-center gap-6 sm:gap-9 mb-8">
              {/* Left Brushed-Gold Fork Silhouette */}
              <motion.svg
                viewBox="0 0 28 120"
                className="w-5 h-24 sm:w-6 sm:h-28 text-[#C9A96B]/80"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
              >
                <path
                  d="M8 8 V38 C8 46 14 48 14 56 V112 M14 8 V38 M20 8 V38 C20 46 14 48 14 56"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Center Porcelain & Gold Charger Plate */}
              <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center">
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-dashed border-[#E2AE3B]/50"
                  />
                )}

                <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-2.5 bg-gradient-to-br from-[#F4EDE2] via-[#E5DAC8] to-[#C6B69C] shadow-[0_28px_65px_-12px_rgba(0,0,0,0.95),inset_0_2px_4px_rgba(255,255,255,0.85)]">
                  <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-[#9C6F29] via-[#F7DF94] to-[#8C5E1A] shadow-inner overflow-hidden">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#18120E]">
                      <AnimatePresence initial={false}>
                        <motion.img
                          key={currentCourse.src}
                          src={currentCourse.src}
                          alt={currentCourse.label}
                          initial={{ opacity: 0, scale: 1.12 }}
                          animate={{ opacity: 1, scale: 1.02 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.65, ease: LUXURY_EASE }}
                          className="absolute inset-0 w-full h-full object-cover saturate-[1.15] contrast-[1.06]"
                        />
                      </AnimatePresence>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(24,18,14,0.6)_100%)]"
                      />
                    </div>

                    {/* Soft Rising Steam */}
                    {!shouldReduceMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex justify-center gap-4 overflow-hidden"
                      >
                        {[0, 0.3, 0.6].map((d, i) => (
                          <motion.span
                            key={i}
                            animate={{
                              y: [22, -46],
                              opacity: [0, 0.5, 0],
                              scaleX: [0.8, 1.4],
                            }}
                            transition={{
                              duration: 1.7,
                              delay: d,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                            className="w-3 h-14 rounded-full bg-white/40 blur-[6px] mt-12"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Brushed-Gold Knife Silhouette */}
              <motion.svg
                viewBox="0 0 28 120"
                className="w-5 h-24 sm:w-6 sm:h-28 text-[#C9A96B]/80"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
              >
                <path
                  d="M14 112 V56 C14 48 18 42 18 28 C18 14 14 8 11 8 V56 C11 60 14 62 14 66"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </div>

            {/* Rotating Course Label */}
            <div className="h-5 overflow-hidden mb-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentCourse.label}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-[11px] uppercase tracking-[0.32em] text-[#E2AE3B] font-semibold"
                >
                  {currentCourse.label} &bull; Shakti Swaad
                </motion.p>
              </AnimatePresence>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-wide">
              <ShinyText text="Shakti Heritage Inn" variant="gold" speed={2.2} />
            </h2>

            {/* Live Percentage & Progress Line */}
            <div className="mt-6 flex items-center gap-4">
              <div className="w-44 h-[2px] bg-[#C9A96B]/20 overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#B96649] via-[#E2AE3B] to-[#FFF6D6] transition-[width] duration-75"
                />
              </div>
              <span className="font-mono text-[11px] tracking-widest text-[#E2AE3B] w-9 text-right">
                {progress}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
