import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { RevealMask } from './RevealText';
import { SAMPLE_ROOMS } from '../data/hotelData';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function StayExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isShowcaseInView = useInView(showcaseRef, {
    once: true,
    amount: 0.2,
    margin: '0px 0px -60px 0px',
  });
  const activeRoom = SAMPLE_ROOMS[activeIndex] || SAMPLE_ROOMS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const rawSculptureY = useTransform(scrollYProgress, [0, 1], [38, -38]);
  const sculptureY = useSpring(rawSculptureY, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      id="stay"
      className="bg-[#F4EDE2] text-[#211914] py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <RevealMask>
              <p className="text-xs uppercase tracking-[0.28em] text-[#777B68] font-semibold mb-4">
                02 — THE STAY
              </p>
            </RevealMask>
            <RevealMask delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#211914] leading-[1.06]">
                Restful Spaces,{' '}
                <span className="italic text-[#B96649]">Thoughtfully</span>{' '}
                Composed.
              </h2>
            </RevealMask>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-5 text-sm sm:text-base text-[#77716C] leading-relaxed"
          >
            Sample accommodation concepts for visual preview—each room concept
            reflects warm textures and quiet proportions. Verified room
            specifications and tariffs will be confirmed with the hotel.
          </motion.p>
        </div>

        {/* Interactive Split Composition (Zero Generic Cards) */}
        <div
          ref={showcaseRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left: Interactive Typographic Room Index with Staggered Scroll Entrance */}
          <div className="lg:col-span-5 divide-y divide-[#C9A96B]/35 border-y border-[#C9A96B]/35">
            {SAMPLE_ROOMS.map((room, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={room.id}
                  type="button"
                  initial={{ opacity: 0, x: -24 }}
                  animate={
                    isShowcaseInView
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -24 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.12,
                    ease: LUXURY_EASE,
                  }}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="w-full text-left py-7 group cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-lg transition-colors ${
                          isActive ? 'text-[#B96649]' : 'text-[#77716C]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`font-serif text-2xl sm:text-3xl transition-colors ${
                          isActive
                            ? 'text-[#211914] font-medium'
                            : 'text-[#211914]/55 group-hover:text-[#211914]'
                        }`}
                      >
                        {room.name}
                      </h3>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#B96649] translate-x-0 opacity-100'
                          : 'text-[#77716C] -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-[#77716C] leading-relaxed pt-3 pl-9">
                          {room.shortDescription}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}

            <div className="pt-8">
              <Link
                to="/hotel-booking"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 bg-[#211914] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-btn-shine"
                />
                <span className="relative">Explore Rooms</span>
                <ArrowRight className="relative w-4 h-4 text-[#C9A96B] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: 3D Perspective Room Showcase Frame + Overlapping Detail */}
          <div className="lg:col-span-7 relative">
            <TiltCard maxTilt={5}>
              <motion.div
                initial={{ clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }}
                animate={
                  isShowcaseInView
                    ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                    : { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }
                }
                transition={{ duration: 1.2, ease: LUXURY_EASE }}
                className="group relative overflow-hidden aspect-[4/3] bg-[#F4EDE2] shadow-[0_28px_60px_-18px_rgba(33,25,20,0.45),0_12px_28px_-10px_rgba(185,102,73,0.22)]"
              >
                {/* Seamless Crossfade (Zero Black Flash) */}
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activeRoom.id}
                    src={activeRoom.images[0].src}
                    alt={activeRoom.images[0].alt}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Hover & Scroll Diagonal Reflective Light Sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-8 left-0 z-10 w-1/3 -translate-x-[130%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[380%]"
                />
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-130%', skewX: -24 }}
                    animate={
                      isShowcaseInView
                        ? { x: '380%', skewX: -24 }
                        : { x: '-130%', skewX: -24 }
                    }
                    transition={{
                      duration: 1.15,
                      delay: 0.55,
                      ease: 'easeOut',
                    }}
                    className="pointer-events-none absolute -inset-y-8 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-gradient-to-t from-[#211914]/75 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute inset-x-4 bottom-4 z-20 border border-[#C9A96B]/35 bg-[#211914]/70 px-4 py-3 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
                      {activeRoom.category} Concept
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-white">
                      {activeRoom.name}
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#F4EDE2]/85">
                    Up to {activeRoom.maxGuests} Guests &bull; {activeRoom.bedConfiguration}
                  </span>
                </div>
              </motion.div>
            </TiltCard>

            {/* Overlapping Architectural Detail */}
            <motion.div
              style={{ y: shouldReduceMotion ? 0 : sculptureY }}
              className="hidden md:block absolute -bottom-10 -left-10 w-44 aspect-[3/4] overflow-hidden border-4 border-[#F4EDE2] shadow-2xl will-change-transform z-20"
            >
              <img
                src={heritageSculpture}
                alt="Carved stone heritage sculpture at Shakti Heritage Inn"
                loading="lazy"
                className="w-full h-full object-cover scale-[1.28] origin-[66%_48%]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
