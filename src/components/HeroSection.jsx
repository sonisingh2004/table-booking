import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BedDouble, UtensilsCrossed } from 'lucide-react';
import { BRAND, HERO_CONTENT } from '../data/homeContent';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[94vh] lg:min-h-screen flex items-center overflow-hidden bg-[#211B1B]"
    >
      {/* Parallax Background Photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Dark Gradient + Ambient Warm Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#211B1B]/95 via-[#211B1B]/70 to-[#211B1B]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#211B1B] via-transparent to-[#211B1B]/45"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#B99A62]/15 blur-3xl z-10 pointer-events-none"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#B99A62]/35 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B99A62] animate-pulse" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E7] font-medium">
                {HERO_CONTENT.eyebrow}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-xs uppercase tracking-[0.26em] text-[#B99A62] mb-3 font-medium"
            >
              {BRAND.name} • Bhubaneswar
            </motion.p>

            {/* Masked Headline Reveal */}
            <div className="overflow-hidden mb-6">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-white leading-[1.06] tracking-tight"
              >
                {HERO_CONTENT.headline}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#F5F0E7]/85 leading-relaxed max-w-xl mb-10 font-light"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                type="button"
                onClick={scrollToMenu}
                className="btn-gold-shimmer group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-[#211B1B] text-xs uppercase tracking-[0.2em] font-semibold shadow-lg hover:shadow-[0_0_25px_rgba(185,154,98,0.4)] hover:-translate-y-0.5 cursor-pointer"
              >
                {HERO_CONTENT.primaryCta}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <Link
                to="/reservation"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white text-xs uppercase tracking-[0.2em] font-medium hover:border-[#B99A62] hover:bg-white/15 hover:-translate-y-0.5 transition-all duration-300"
              >
                {HERO_CONTENT.secondaryCta}
              </Link>
            </motion.div>
          </div>

          {/* Floating Glassmorphic Dual-Experience Quick Dock */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl bg-[#211B1B]/65 backdrop-blur-xl border border-[#B99A62]/30 p-5 sm:p-6 shadow-2xl space-y-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62] font-semibold">
                QUICK RESERVATIONS
              </p>

              <Link
                to="/reservation"
                className="group flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#642B35]/80 border border-white/10 hover:border-[#B99A62]/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#B99A62]/15 flex items-center justify-center text-[#B99A62]">
                    <UtensilsCrossed className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Restaurant Table
                    </p>
                    <p className="text-[11px] text-[#F5F0E7]/65">
                      Reserve dining experience
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/hotel-booking"
                className="group flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#642B35]/80 border border-white/10 hover:border-[#B99A62]/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#B99A62]/15 flex items-center justify-center text-[#B99A62]">
                    <BedDouble className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Hotel Room Stay
                    </p>
                    <p className="text-[11px] text-[#F5F0E7]/65">
                      Explore rooms &amp; enquire
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
