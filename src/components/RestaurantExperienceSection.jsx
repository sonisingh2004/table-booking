import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/homeContent';
import expFamily from '../assets/images/exp-family.jpg';

export default function RestaurantExperienceSection() {
  return (
    <section
      id="restaurant"
      className="bg-white text-[#241B1A] py-24 lg:py-36 overflow-hidden border-y border-[#D7B77C]/25"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Editorial Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          {/* Large Dining Atmosphere Photo */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="overflow-hidden aspect-[16/10] shadow-xl group">
              <img
                src={expFamily}
                alt="Warm family dining table with copper serving bowls and linen napkins at Shakti Heritage Inn"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -left-4 w-28 h-28 border-l-2 border-b-2 border-[#C66B4E]/50 pointer-events-none"
            />
          </motion.div>

          {/* Warm Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#C66B4E] font-semibold">
              THE RESTAURANT
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#241B1A] leading-[1.1]">
              Vibrant Flavours, Shared Around the Table.
            </h2>
            <div className="w-16 h-[2px] bg-[#78816A]" aria-hidden="true" />
            <p className="text-base sm:text-lg text-[#77716C] leading-relaxed">
              From slow-simmered Indian classics to warm, unhurried evening
              service, our dining room invites guests to savour every course in
              an atmosphere made for connection.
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
          </motion.div>
        </div>

        {/* Food Photography Showcase (Sample Culinary Preview) */}
        <div className="pt-12 border-t border-[#D7B77C]/30">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#78816A] font-semibold mb-1.5">
                {SIGNATURE_DISHES.eyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
                {SIGNATURE_DISHES.heading}
              </h3>
            </div>
            <p className="text-xs text-[#77716C] italic">
              {SIGNATURE_DISHES.note}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {SIGNATURE_DISHES.items.map((dish, idx) => (
              <motion.article
                key={dish.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="group flex flex-col"
              >
                <div className="overflow-hidden aspect-[3/4] bg-[#241B1A] mb-4">
                  <img
                    src={dish.image}
                    alt={dish.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C66B4E] font-semibold mb-1">
                  {dish.category}
                </span>
                <h4 className="font-serif text-2xl text-[#241B1A] font-medium mb-1.5 group-hover:text-[#C66B4E] transition-colors">
                  {dish.name}
                </h4>
                <p className="text-sm text-[#77716C] leading-relaxed">
                  {dish.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
