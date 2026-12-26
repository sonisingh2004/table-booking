import { motion } from 'framer-motion';
import { DINING_EXPERIENCES } from '../data/homeContent';

export default function DiningExperience() {
  return (
    <section
      id="experience"
      className="bg-[#F5F0E7] text-[#211B1B] py-24 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center mb-16 lg:mb-24"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#642B35]/10 text-[11px] uppercase tracking-[0.24em] text-[#642B35] font-semibold mb-4">
            {DINING_EXPERIENCES.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211B1B] leading-[1.15] mb-6">
            {DINING_EXPERIENCES.heading}
          </h2>
          <div className="w-16 h-[2px] rounded-full bg-[#B99A62] mx-auto mb-6" aria-hidden="true" />
          <p className="text-base sm:text-lg text-[#77716C] leading-relaxed">
            {DINING_EXPERIENCES.description}
          </p>
        </motion.div>

        {/* Three Experience Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {DINING_EXPERIENCES.highlights.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white/80 rounded-2xl p-4 border border-[#B99A62]/20 hover:border-[#B99A62]/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[3/2] mb-5">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#211B1B]/80 backdrop-blur-md border border-[#B99A62]/40 flex items-center justify-center font-serif text-sm text-[#B99A62] font-medium">
                  {item.number}
                </span>
              </div>

              <div className="px-2 pb-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#211B1B] group-hover:text-[#642B35] transition-colors mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#77716C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
