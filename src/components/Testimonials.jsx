import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_CONTENT } from '../data/homeContent';

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#F5F0E7] text-[#211B1B] py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#642B35]/10 text-[11px] uppercase tracking-[0.24em] text-[#642B35] font-semibold mb-4">
            {TESTIMONIALS_CONTENT.eyebrow}
          </span>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211B1B] leading-[1.15] mb-5"
          >
            {TESTIMONIALS_CONTENT.heading}
          </h2>
          <div className="w-14 h-[2px] rounded-full bg-[#B99A62] mx-auto mb-4" aria-hidden="true" />
          <p className="text-xs text-[#77716C] italic">
            {TESTIMONIALS_CONTENT.notice}
          </p>
        </motion.div>

        {/* Neutral Editorial Reflection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TESTIMONIALS_CONTENT.items.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl bg-white/85 border border-[#B99A62]/30 p-8 sm:p-10 lg:p-12 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#B99A62]/15 flex items-center justify-center mb-6">
                  <Quote
                    className="w-5 h-5 text-[#B99A62]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-serif text-xl sm:text-2xl text-[#211B1B] leading-relaxed italic mb-8">
                  {item.quote}
                </p>
              </div>

              <footer className="pt-5 border-t border-[#B99A62]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <cite className="not-italic text-xs uppercase tracking-[0.2em] font-semibold text-[#642B35]">
                  {item.attribution}
                </cite>
                <span className="text-xs text-[#77716C]">{item.context}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
