import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { BRAND, HERO_CONTENT } from '../data/homeContent';
import heroBgVideo from '../assets/Shakti Heritage Inn - Property Introduction Shoot  - A premium place to Stay in Bhubaneswar_41_55.mp4';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#241B1A] text-[#F8F5EF]"
    >
      {/* Full-bleed Native-Scale Background Video for Maximum Sharpness */}
      <motion.div
        initial={{ clipPath: 'inset(4% 2% 4% 2%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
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
          className="w-full h-full object-cover object-center"
        />

        {/* Subtle Scrim Only Behind Text Areas so Video Clarity Shines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#241B1A]/75 via-[#241B1A]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241B1A]/80 via-transparent to-[#241B1A]/30"
        />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24 sm:h-28 relative z-20" />

      {/* Center Editorial Composition */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Oversized Editorial Typography */}
          <motion.div style={{ y: titleY }} className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[11px] uppercase tracking-[0.32em] text-[#D7B77C] font-medium mb-6 drop-shadow"
            >
              {BRAND.name} — Bhubaneswar, Odisha
            </motion.p>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-normal text-white leading-[0.98] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Where Warmth,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="block italic text-[#D7B77C]"
                >
                  Craft &amp; Hospitality
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.47, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Come Together.
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Right: Clean Editorial Supporting Copy & Table CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:border-l lg:border-[#D7B77C]/50 lg:pl-8 space-y-6 pb-2"
          >
            <p className="text-sm sm:text-base text-[#F8F5EF]/95 leading-relaxed font-light max-w-sm drop-shadow">
              {HERO_CONTENT.description}
            </p>

            <div>
              <Link
                to="/reservation"
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-[#C66B4E] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D7B77C] hover:text-[#241B1A] transition-colors shadow-lg"
              >
                <span>Reserve a Table</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Bar */}
      <div className="relative z-20 border-t border-white/15 bg-[#241B1A]/65 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[#D7B77C]/85">
          <span>Shakti Swaad &bull; Plot No. 2, Bapuji Nagar</span>
          <a
            href="#booking-intro"
            className="hover:text-white transition-colors"
          >
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}
