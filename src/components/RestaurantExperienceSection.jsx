import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { RevealMask } from './RevealText';
import { SIGNATURE_DISHES } from '../data/homeContent';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';

const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function RestaurantExperienceSection() {
  const gridRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isGridInView = useInView(gridRef, {
    once: true,
    amount: 0.15,
    margin: '0px 0px -60px 0px',
  });

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });

  const oddY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const evenY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="restaurant"
      className="bg-white text-[#211914] py-24 lg:py-36 overflow-hidden border-y border-[#C9A96B]/25"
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
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#211914] transition-colors duration-300"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/reservation"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#777B68] text-[#211914] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#777B68] hover:text-white transition-colors duration-300"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ clipPath: 'inset(6% 0 6% 0)', opacity: 0.7 }}
            whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 overflow-hidden aspect-[16/10] shadow-xl"
          >
            <img
              src={restaurantMain}
              alt="Shakti Swaad Multi-Cuisine Restaurant dining room at Shakti Heritage Inn"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>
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
                <TiltCard>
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
                      className={`relative overflow-hidden bg-[#211914] mb-5 shadow-md ${
                        isOddCard ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={dish.image}
                        alt={dish.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3.5 left-3.5 font-serif text-2xl text-white/95 drop-shadow">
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
