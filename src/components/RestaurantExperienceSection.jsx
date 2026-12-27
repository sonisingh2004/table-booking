import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { SIGNATURE_DISHES } from '../data/homeContent';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';

export default function RestaurantExperienceSection() {
  return (
    <section
      id="restaurant"
      className="bg-white text-[#241B1A] py-24 lg:py-36 overflow-hidden border-y border-[#D7B77C]/25"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Asymmetric Editorial Dining Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-20">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C66B4E] font-semibold">
              01 — SHAKTI SWAAD • THE RESTAURANT
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#241B1A] leading-[1.06]">
              Vibrant Flavours,{' '}
              <span className="italic text-[#78816A]">Shared</span> Around the
              Table.
            </h2>
            <p className="text-base sm:text-lg text-[#77716C] leading-relaxed max-w-lg">
              At Shakti Swaad, our in-house multi-cuisine restaurant in Bapuji
              Nagar, savour North Indian classics, regional flavours, and warm
              hospitality daily from 11:00 AM to 10:00 PM.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#C66B4E] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#241B1A] transition-colors duration-300"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/reservation"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#78816A] text-[#241B1A] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#78816A] hover:text-white transition-colors duration-300"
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D7B77C]/35 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#78816A] font-semibold mb-1">
              {SIGNATURE_DISHES.eyebrow}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
              {SIGNATURE_DISHES.heading}
            </h3>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#C66B4E] hover:text-[#241B1A] transition-colors"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Contained Staggered Editorial Grid (No Horizontal Clipping) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {SIGNATURE_DISHES.items.map((dish, idx) => {
            const isPortrait = idx % 2 === 0;
            return (
              <TiltCard
                key={dish.id}
                className={idx % 2 === 1 ? 'lg:mt-10' : ''}
              >
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="group flex flex-col"
                >
                  <div
                    className={`relative overflow-hidden bg-[#241B1A] mb-5 shadow-md ${
                      isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'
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

                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C66B4E] font-semibold mb-1.5">
                    {dish.category}
                  </span>
                  <h4 className="font-serif text-2xl text-[#241B1A] font-medium mb-2 group-hover:text-[#C66B4E] transition-colors">
                    {dish.name}
                  </h4>
                  <p className="text-sm text-[#77716C] leading-relaxed">
                    {dish.description}
                  </p>
                </motion.article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
