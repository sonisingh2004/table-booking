import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function PageHero({
  eyebrow,
  heading,
  description,
  image,
  imageAlt,
  variant = 'espresso',
}) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const bgClass = variant === 'burgundy' ? 'bg-[#3B1E1B]' : 'bg-[#211914]';

  return (
    <section
      ref={heroRef}
      className={`relative min-h-[56vh] sm:min-h-[64vh] flex items-end overflow-hidden ${bgClass} pt-32 pb-16 sm:pb-24`}
    >
      {image && (
        <motion.div
          initial={{ clipPath: 'inset(6% 2% 6% 2%)', scale: 1.06 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={image}
            alt={imageAlt || heading}
            className="w-full h-full object-cover object-[center_40%] opacity-60"
          />
        </motion.div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#211914]/85 via-[#211914]/45 to-[#211914]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#211914] via-transparent to-[#211914]/35"
      />

      <motion.div
        style={{ y: titleY }}
        className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1px] w-8 bg-[#B96649]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A96B] font-medium">
                {eyebrow}
              </p>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[1.03] tracking-tight"
              >
                {heading}
              </motion.h1>
            </div>
          </div>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="lg:col-span-4 lg:border-l lg:border-[#C9A96B]/40 lg:pl-6 text-sm sm:text-base text-[#F4EDE2]/80 leading-relaxed font-light"
            >
              {description}
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
