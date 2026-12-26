import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { BRAND, HERO_CONTENT } from '../data/homeContent';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center overflow-hidden bg-[#241B1A]"
    >
      {/* Parallax Background Photography with Gentle Slow Zoom */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0.75, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.04 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Editorial Dark Espresso Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#241B1A]/90 via-[#241B1A]/60 to-[#241B1A]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#241B1A]/85 via-transparent to-[#241B1A]/40"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-28 lg:pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D7B77C] font-medium mb-5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C66B4E]" aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </motion.div>

          {/* Masked Headline Reveal */}
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-white leading-[1.06] tracking-tight"
            >
              {HERO_CONTENT.headline}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl text-[#F8F5EF]/85 leading-relaxed max-w-xl mb-10 font-light"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              to="/hotel-booking"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C66B4E] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D7B77C] hover:text-[#241B1A] transition-all duration-300 shadow-lg"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/reservation"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#F8F5EF]/45 text-white text-xs uppercase tracking-[0.2em] font-medium hover:border-[#D7B77C] hover:text-[#D7B77C] transition-colors duration-300"
            >
              {HERO_CONTENT.secondaryCta}
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-8 text-xs text-[#F8F5EF]/60 tracking-wider uppercase"
          >
            {BRAND.name} • {BRAND.location}
          </motion.p>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#booking-intro"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-16 lg:bottom-20 right-8 lg:right-12 z-20 text-[#F8F5EF]/70 hover:text-[#D7B77C] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#D7B77C]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
