import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

/**
 * Editorial mask reveal for headings and eyebrows.
 * Triggers comfortably inside the viewport with an unhurried luxury pace.
 */
export function RevealMask({ children, delay = 0, className = '' }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.25,
    margin: '0px 0px -60px 0px',
  });

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 36, opacity: 0 }}
        transition={{ duration: 1.15, delay: delay + 0.08, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Horizontal divider line that draws itself from left to right when scrolled into view.
 */
export function RevealLine({ delay = 0.2, className = 'w-16 h-[2px] bg-[#C9A96B]' }) {
  const lineRef = useRef(null);
  const isInView = useInView(lineRef, {
    once: true,
    amount: 0.25,
    margin: '0px 0px -60px 0px',
  });

  return (
    <motion.div
      ref={lineRef}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      className={`origin-left ${className}`}
    />
  );
}
