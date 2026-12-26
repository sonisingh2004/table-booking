import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/homeContent';

export default function AboutSection() {
  return (
    <section
      id="story"
      className="relative bg-[#F5F0E7] text-[#211B1B] py-24 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Left Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl aspect-[3/4] max-w-lg mx-auto lg:mx-0 shadow-2xl group">
              <img
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#211B1B]/30 via-transparent to-transparent"
              />
            </div>
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-5 -right-5 lg:right-8 w-36 h-36 rounded-3xl border border-[#B99A62]/45 -z-0 pointer-events-none"
            />
          </motion.div>

          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6 relative"
          >
            <span
              aria-hidden="true"
              className="font-serif text-7xl sm:text-8xl font-normal text-[#B99A62]/25 leading-none select-none block mb-2"
            >
              {ABOUT_CONTENT.sectionNumber}
            </span>

            <span className="inline-block px-3.5 py-1 rounded-full bg-[#642B35]/10 text-[11px] uppercase tracking-[0.24em] text-[#642B35] font-semibold mb-5">
              {ABOUT_CONTENT.eyebrow}
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211B1B] leading-[1.15] mb-6">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="w-16 h-[2px] rounded-full bg-[#B99A62] mb-7" aria-hidden="true" />

            <p className="text-base sm:text-lg text-[#77716C] leading-relaxed mb-10 max-w-xl">
              {ABOUT_CONTENT.description}
            </p>

            <Link
              to="/about"
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#211B1B] text-[#F5F0E7] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#642B35] hover:-translate-y-0.5 transition-all duration-300 shadow-md"
            >
              <span>{ABOUT_CONTENT.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
