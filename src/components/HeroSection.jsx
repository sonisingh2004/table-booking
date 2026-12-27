import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Star } from 'lucide-react';
import ShinyText from './ShinyText';
import { BRAND, HERO_CONTENT } from '../data/homeContent';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import heroBgVideo from '../assets/Shakti Heritage Inn - Property Introduction Shoot  - A premium place to Stay in Bhubaneswar_41_55.mp4';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#211914] text-[#F4EDE2]"
    >
      {/* Sharp, Vivid Full-Bleed Background Video */}
      <motion.div
        initial={{ clipPath: 'inset(3% 1.5% 3% 1.5%)', scale: 1.07 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        transition={{ duration: 1.4, ease: LUXURY_EASE }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <video
          src={heroBgVideo}
          poster={HERO_CONTENT.image}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover object-center saturate-[1.15] contrast-[1.06] brightness-[1.02]"
        />

        {/* Balanced Directional Scrim — Keeps Center Open & Left/Right Text Crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#16100C]/80 via-[#16100C]/25 to-[#16100C]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#211914] via-transparent to-[#16100C]/45"
        />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24 sm:h-28 relative z-20" />

      {/* Asymmetric Bottom-Aligned Editorial Composition */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full py-10 lg:py-16 mt-auto mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Bold Shiny Glass Pill + Oversized Serif Headline */}
          <motion.div style={{ y: titleY }} className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="btn-border-shine relative overflow-hidden inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#211914]/70 backdrop-blur-md border border-[#C9A96B]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_28px_rgba(0,0,0,0.45)] mb-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-btn-shine"
              />
              <Star
                className="relative w-3.5 h-3.5 fill-[#C9A96B] text-[#C9A96B]"
                aria-hidden="true"
              />
              <ShinyText
                text={`${BRAND.name} • ${RESTAURANT_INFO.googleRating} ★ Rated • Bhubaneswar`}
                variant="ivory"
                speed={2.8}
                className="relative text-xs uppercase tracking-[0.24em] font-bold"
              />
            </motion.div>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-medium text-white leading-[0.98] tracking-tight drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
                  className="block"
                >
                  Where Warmth,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.32, ease: LUXURY_EASE }}
                  className="block italic font-semibold drop-shadow-[0_4px_24px_rgba(226,174,59,0.35)]"
                >
                  <ShinyText text="Craft & Hospitality" variant="gold" speed={2.6} />
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.44, ease: LUXURY_EASE }}
                  className="block"
                >
                  Come Together.
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Right: Editorial Supporting Copy & Shiny CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: LUXURY_EASE }}
            className="lg:col-span-4 lg:border-l lg:border-[#C9A96B]/55 lg:pl-8 space-y-6 pb-2"
          >
            <p className="text-sm sm:text-base text-[#F4EDE2]/95 leading-relaxed font-light max-w-sm drop-shadow">
              {HERO_CONTENT.description}
            </p>

            <div className="space-y-4">
              <Link
                to="/reservation"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#B96649]/95 backdrop-blur-md text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C9A96B] hover:text-[#211914] hover:-translate-y-0.5 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_32px_-8px_rgba(185,102,73,0.8)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-btn-shine"
                />
                <span className="relative">Reserve a Table</span>
                <ArrowDownRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#E2AE3B] font-bold drop-shadow">
                  Also Available On
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href={RESTAURANT_INFO.deliveryPartners.swiggy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#FC8019] text-white text-xs tracking-wide font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-6px_rgba(252,128,25,0.65)] hover:bg-[#e57010] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>Swiggy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.deliveryPartners.zomato}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#E23744] text-white text-xs tracking-wide font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-6px_rgba(226,55,68,0.65)] hover:bg-[#cb2b37] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>Zomato</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Spacer for Floating Glass Booking Dock */}
      <div className="h-10 sm:h-14 relative z-20" />
    </section>
  );
}
