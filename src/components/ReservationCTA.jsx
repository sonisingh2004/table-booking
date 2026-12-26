import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RESERVATION_CTA } from '../data/homeContent';

export default function ReservationCTA() {
  return (
    <section
      id="reserve-cta"
      className="relative bg-[#211B1B] text-white py-28 lg:py-40 overflow-hidden"
    >
      {/* Background Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESERVATION_CTA.image}
          alt={RESERVATION_CTA.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#211B1B]/85 via-[#642B35]/55 to-[#211B1B]/95"
        />
      </div>

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#B99A62]/15 blur-3xl z-0 pointer-events-none"
      />

      {/* Centered Editorial Glass Frame */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-[#B99A62]/35 bg-[#211B1B]/65 backdrop-blur-xl px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-[#B99A62]/30 text-[11px] uppercase tracking-[0.26em] text-[#B99A62] font-medium mb-5">
            {RESERVATION_CTA.eyebrow}
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.12] mb-6">
            {RESERVATION_CTA.heading}
          </h2>

          <div className="w-16 h-[2px] rounded-full bg-[#B99A62] mx-auto mb-7" aria-hidden="true" />

          <p className="text-base sm:text-lg text-[#F5F0E7]/85 max-w-xl mx-auto leading-relaxed font-light mb-10">
            {RESERVATION_CTA.description}
          </p>

          <Link
            to="/reservation"
            className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#C66B4E] text-white text-xs uppercase tracking-[0.22em] font-semibold shadow-xl hover:bg-[#D7B77C] hover:text-[#241B1A] hover:-translate-y-0.5 transition-all"
          >
            <span>{RESERVATION_CTA.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
