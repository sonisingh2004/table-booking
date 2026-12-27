import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { HeartHandshake, Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import { RevealMask } from './RevealText';
import { DINING_EXPERIENCES } from '../data/homeContent';

const EXPERIENCE_ICONS = [Users, Sparkles, UtensilsCrossed];

export default function ExperiencesAmenitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const imageWrapRef = useRef(null);
  const isImageInView = useInView(imageWrapRef, {
    once: true,
    amount: 0.2,
    margin: '0px 0px -60px 0px',
  });
  const activeItem =
    DINING_EXPERIENCES.highlights[activeIdx] ||
    DINING_EXPERIENCES.highlights[0];

  return (
    <section
      id="experiences"
      className="bg-[#F4EDE2] text-[#211914] pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <RevealMask>
              <p className="text-xs uppercase tracking-[0.28em] text-[#777B68] font-semibold mb-4">
                03 — EXPERIENCES &amp; HOSPITALITY
              </p>
            </RevealMask>
            <RevealMask delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#211914] leading-[1.06]">
                {DINING_EXPERIENCES.heading}
              </h2>
            </RevealMask>
          </div>

          <div className="lg:col-span-5 flex items-start gap-3 text-sm text-[#77716C] leading-relaxed">
            <HeartHandshake
              className="w-5 h-5 text-[#B96649] shrink-0 mt-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p>{DINING_EXPERIENCES.description}</p>
          </div>
        </div>

        {/* Interactive Split: Masked Image Frame + Oversized Typographic List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Dynamic Large Photograph with Curtain Reveal */}
          <div ref={imageWrapRef} className="lg:col-span-6">
            <motion.div
              initial={{ clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }}
              animate={
                isImageInView
                  ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                  : { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }
              }
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden aspect-[4/3] bg-[#F4EDE2] shadow-xl"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute top-4 left-4 z-10 bg-[#211914]/80 backdrop-blur-sm px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C9A96B]">
                {activeItem.number} — {activeItem.title}
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Editorial List */}
          <div className="lg:col-span-6 divide-y divide-[#C9A96B]/40 border-y border-[#C9A96B]/40">
            {DINING_EXPERIENCES.highlights.map((item, idx) => {
              const Icon = EXPERIENCE_ICONS[idx % EXPERIENCE_ICONS.length];
              const isActive = idx === activeIdx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="w-full text-left py-7 sm:py-8 group cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Icon
                        className={`w-5 h-5 transition-colors ${
                          isActive ? 'text-[#B96649]' : 'text-[#777B68]/60'
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <h3
                        className={`font-serif text-3xl sm:text-4xl transition-colors ${
                          isActive
                            ? 'text-[#211914] font-medium'
                            : 'text-[#211914]/50 group-hover:text-[#211914]'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`font-serif text-xl transition-colors ${
                        isActive ? 'text-[#B96649]' : 'text-[#77716C]/60'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  <p
                    className={`mt-3 pl-9 text-sm sm:text-base leading-relaxed transition-colors ${
                      isActive ? 'text-[#77716C]' : 'text-[#77716C]/65'
                    }`}
                  >
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
