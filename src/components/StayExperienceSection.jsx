import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { SAMPLE_ROOMS } from '../data/hotelData';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';

export default function StayExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const activeRoom = SAMPLE_ROOMS[activeIndex] || SAMPLE_ROOMS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const sculptureY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      id="stay"
      className="bg-[#F8F5EF] text-[#241B1A] py-24 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#78816A] font-semibold mb-4">
              02 — THE STAY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#241B1A] leading-[1.06]">
              Restful Spaces,{' '}
              <span className="italic text-[#C66B4E]">Thoughtfully</span>{' '}
              Composed.
            </h2>
          </motion.div>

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive Typographic Room Index */}
          <div className="lg:col-span-5 divide-y divide-[#D7B77C]/35 border-y border-[#D7B77C]/35">
            {SAMPLE_ROOMS.map((room, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="w-full text-left py-7 group cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-lg transition-colors ${
                          isActive ? 'text-[#C66B4E]' : 'text-[#77716C]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`font-serif text-2xl sm:text-3xl transition-colors ${
                          isActive
                            ? 'text-[#241B1A] font-medium'
                            : 'text-[#241B1A]/55 group-hover:text-[#241B1A]'
                        }`}
                      >
                        {room.name}
                      </h3>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#C66B4E] translate-x-0 opacity-100'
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
                </button>
              );
            })}

            <div className="pt-8">
              <Link
                to="/hotel-booking"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#241B1A] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C66B4E] transition-colors duration-300"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4 text-[#D7B77C] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: 3D Perspective Room Showcase Frame + Overlapping Detail */}
          <div className="lg:col-span-7 relative">
            <TiltCard maxTilt={3}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#241B1A] border border-[#D7B77C]/30 shadow-[0_26px_55px_-28px_rgba(36,27,26,0.55)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeRoom.id}
                    src={activeRoom.images[0].src}
                    alt={activeRoom.images[0].alt}
                    initial={{ opacity: 0.3, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#241B1A]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#241B1A]/55 px-4 py-3 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D7B77C] font-semibold">
                      {activeRoom.category} Concept
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-white">
                      {activeRoom.name}
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#F8F5EF]/85">
                    Up to {activeRoom.maxGuests} Guests &bull; {activeRoom.bedConfiguration}
                  </span>
                </div>
              </div>
            </TiltCard>

            {/* Overlapping Architectural Detail */}
            <motion.div
              style={{ y: sculptureY }}
              className="hidden md:block absolute -bottom-10 -left-10 w-44 aspect-[3/4] overflow-hidden rounded-2xl border-4 border-[#F8F5EF] shadow-2xl will-change-transform z-10"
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
