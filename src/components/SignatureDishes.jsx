import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/homeContent';

export default function SignatureDishes() {
  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#211B1B] via-[#241B1D] to-[#211B1B] text-[#F5F0E7] py-24 lg:py-36 overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#642B35]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/5 border border-[#B99A62]/30 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B99A62]" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A62] font-medium">
                {SIGNATURE_DISHES.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.15] mb-4">
              {SIGNATURE_DISHES.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#F5F0E7]/75 leading-relaxed font-light">
              {SIGNATURE_DISHES.description}
            </p>
          </div>

          <p className="text-xs text-[#B99A62]/80 italic max-w-xs lg:text-right">
            {SIGNATURE_DISHES.note}
          </p>
        </motion.div>

        {/* Editorial 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-start">
          {SIGNATURE_DISHES.items.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#B99A62]/50 p-3.5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl ${
                idx % 2 === 1 ? 'lg:mt-10' : ''
              }`}
            >
              {/* Image Container */}
              <div
                className={`relative overflow-hidden rounded-xl bg-[#181313] mb-5 ${
                  dish.aspect === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/4]'
                }`}
              >
                <img
                  src={dish.image}
                  alt={dish.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#211B1B]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#211B1B]/75 backdrop-blur-md border border-[#B99A62]/30 text-[10px] uppercase tracking-[0.18em] text-[#B99A62] font-medium">
                  {dish.category}
                </span>
              </div>

              <div className="px-1.5 pb-2">
                <h3 className="font-serif text-2xl text-white font-medium mb-2 group-hover:text-[#B99A62] transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-sm text-[#F5F0E7]/70 leading-relaxed font-light">
                  {dish.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Section Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-16 pt-10 border-t border-white/10 flex justify-center sm:justify-start"
        >
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C66B4E] text-white text-xs uppercase tracking-[0.2em] font-semibold shadow-lg hover:bg-[#D7B77C] hover:text-[#241B1A] hover:-translate-y-0.5 transition-all"
          >
            <span>{SIGNATURE_DISHES.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
