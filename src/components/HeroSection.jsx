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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#211914] text-[#F4EDE2]"
    >
      {/* Full-bleed Background Video with Subtle Cinematic Zoom */}
      <motion.div
        initial={{ clipPath: 'inset(3% 1.5% 3% 1.5%)', scale: 1.07 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Balanced Directional Gradient Scrim for Crisp Editorial Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#211914]/80 via-[#211914]/35 to-[#211914]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#211914]/85 via-transparent to-[#211914]/35"
        />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24 sm:h-28 relative z-20" />

      {/* Center Editorial Composition */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Oversized Editorial Typography */}
          <motion.div style={{ y: titleY }} className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-[#C9A96B]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C9A96B] font-medium drop-shadow">
                {BRAND.name} &mdash; Bhubaneswar, Odisha
              </p>
            </motion.div>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-white leading-[0.98] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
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
                  className="block italic text-[#C9A96B]"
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
            className="lg:col-span-4 lg:border-l lg:border-[#C9A96B]/50 lg:pl-8 space-y-6 pb-2"
          >
            <p className="text-sm sm:text-base text-[#F4EDE2]/95 leading-relaxed font-light max-w-sm drop-shadow">
              {HERO_CONTENT.description}
            </p>

            <div>
              <Link
                to="/reservation"
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C9A96B] hover:text-[#211914] hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
              >
                <span>Reserve a Table</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Bar */}
      <div className="relative z-20 border-t border-white/15 bg-[#211914]/65 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[#C9A96B]/85">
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
