import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { RevealMask } from './RevealText';
import { SIGNATURE_DISHES } from '../data/homeContent';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function RestaurantExperienceSection() {
  const diningImgRef = useRef(null);
  const gridRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isDiningImgInView = useInView(diningImgRef, {
    once: true,
    amount: 0.25,
    margin: '0px 0px -60px 0px',
  });
  const isGridInView = useInView(gridRef, {
    once: true,
    amount: 0.15,
    margin: '0px 0px -60px 0px',
  });

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });

  const rawOddY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const rawEvenY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const oddY = useSpring(rawOddY, { stiffness: 120, damping: 24, mass: 0.5 });
  const evenY = useSpring(rawEvenY, { stiffness: 120, damping: 24, mass: 0.5 });

  return (
    <section
      id="restaurant"
      className="bg-white text-[#211914] py-20 lg:py-24 overflow-hidden border-y border-[#C9A96B]/25"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Asymmetric Editorial Dining Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-20">
          <div className="lg:col-span-6 space-y-6">
            <RevealMask>
              <p className="text-xs uppercase tracking-[0.28em] text-[#B96649] font-semibold">
                01 — SHAKTI SWAAD • THE RESTAURANT
              </p>
            </RevealMask>
            <RevealMask delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#211914] leading-[1.06]">
                Vibrant Flavours,{' '}
                <span className="italic text-[#777B68]">Shared</span> Around the
                Table.
              </h2>
            </RevealMask>
            <p className="text-base sm:text-lg text-[#77716C] leading-relaxed max-w-lg">
              At Shakti Swaad, our in-house multi-cuisine restaurant in Bapuji
              Nagar, savour North Indian classics, regional flavours, and warm
              hospitality daily from 11:00 AM to 10:00 PM.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3.5 border border-[#B96649] bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#211914] hover:border-[#211914] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-btn-shine"
                />
                <span className="relative">Explore Menu</span>
                <ArrowRight className="relative w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
              <Link
                to="/reservation"
                className="btn-border-shine relative overflow-hidden inline-flex items-center justify-center px-7 py-3.5 border border-[#777B68] bg-transparent text-[#211914] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#777B68] hover:text-white hover:-translate-y-0.5 transition-all duration-300 ease-out"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C9A96B]/30 to-transparent animate-btn-shine"
                />
                <span className="relative">Reserve a Table</span>
              </Link>
            </div>
          </div>

          <div ref={diningImgRef} className="lg:col-span-6 relative">
            {/* Offset Architectural Gold Frame for 3D Depth */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-[#C9A96B]/45 pointer-events-none"
            />
            <TiltCard maxTilt={5.5}>
              <motion.div
                initial={{ clipPath: 'inset(0% 100% 0% 0%)', scale: 1.12 }}
                animate={
                  isDiningImgInView
                    ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                    : { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.12 }
                }
                transition={{ duration: 1.25, ease: LUXURY_EASE }}
                className="group relative overflow-hidden aspect-[16/10] bg-[#211914] border border-[#C9A96B]/35 shadow-[0_32px_64px_-16px_rgba(33,25,20,0.45),0_12px_28px_-10px_rgba(185,102,73,0.28)]"
              >
                <img
                  src={restaurantMain}
                  alt="Shakti Swaad Multi-Cuisine Restaurant dining room at Shakti Heritage Inn"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Glossy Reflective Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.14] via-transparent to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                />
                {/* Hover-Triggered Diagonal Light Sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-8 left-0 w-1/3 -translate-x-[130%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[380%]"
                />
                {/* On-Scroll Diagonal Light Sweep (Preserves skewX alongside x) */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-130%', skewX: -24 }}
                    animate={
                      isDiningImgInView
                        ? { x: '380%', skewX: -24 }
                        : { x: '-130%', skewX: -24 }
                    }
                    transition={{
                      duration: 1.15,
                      delay: 0.55,
                      ease: 'easeOut',
                    }}
                    className="pointer-events-none absolute -inset-y-8 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                )}
              </motion.div>
            </TiltCard>
          </div>
        </div>

        {/* Culinary Showcase Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C9A96B]/35 mb-12">
          <div>
            <RevealMask>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#777B68] font-semibold mb-1">
                {SIGNATURE_DISHES.eyebrow}
              </p>
            </RevealMask>
            <RevealMask delay={0.08}>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211914] font-medium">
                {SIGNATURE_DISHES.heading}
              </h3>
            </RevealMask>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#B96649] hover:text-[#211914] transition-colors"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Contained Staggered Editorial Grid with Counter-Parallax */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start"
        >
          {SIGNATURE_DISHES.items.map((dish, idx) => {
            const isOddCard = idx % 2 === 0;
            const parallaxY = shouldReduceMotion ? 0 : isOddCard ? oddY : evenY;

            return (
              <motion.div
                key={dish.id}
                style={{ y: parallaxY }}
                className={`will-change-transform ${!isOddCard ? 'lg:mt-10' : ''}`}
              >
                <TiltCard maxTilt={5.5}>
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={
                      isGridInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 40 }
                    }
                    transition={{
                      duration: 1.0,
                      delay: idx * 0.15,
                      ease: LUXURY_EASE,
                    }}
                    className="group flex flex-col"
                  >
                    <div
                      className={`relative overflow-hidden bg-[#F4EDE2] mb-5 shadow-[0_14px_30px_-14px_rgba(33,25,20,0.3)] group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_56px_-16px_rgba(33,25,20,0.45),0_12px_28px_-10px_rgba(185,102,73,0.28)] transition-all duration-500 ease-out ${
                        isOddCard ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={dish.image}
                        alt={dish.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      {/* Diagonal Reflective Light Sweep on Hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-y-8 left-0 w-1/3 -translate-x-[130%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[380%]"
                      />
                      {/* Staggered Diagonal Light Sweep on Scroll */}
                      {!shouldReduceMotion && (
                        <motion.div
                          aria-hidden="true"
                          initial={{ x: '-130%', skewX: -24 }}
                          animate={
                            isGridInView
                              ? { x: '380%', skewX: -24 }
                              : { x: '-130%', skewX: -24 }
                          }
                          transition={{
                            duration: 1.0,
                            delay: 0.35 + idx * 0.16,
                            ease: 'easeOut',
                          }}
                          className="pointer-events-none absolute -inset-y-8 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      )}
                      <span className="absolute top-3.5 left-3.5 font-serif text-2xl text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                        0{idx + 1}
                      </span>
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#B96649] font-semibold mb-1.5">
                      {dish.category}
                    </span>
                    <h4 className="font-serif text-2xl text-[#211914] font-medium mb-2 group-hover:text-[#B96649] transition-colors">
                      {dish.name}
                    </h4>
                    <p className="text-sm text-[#77716C] leading-relaxed">
                      {dish.description}
                    </p>
                  </motion.article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
