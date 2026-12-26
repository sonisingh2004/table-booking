import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import { DINING_EXPERIENCES } from '../data/homeContent';

const EXPERIENCE_ICONS = [Users, Sparkles, UtensilsCrossed];

export default function ExperiencesAmenitiesSection() {
  return (
    <section
      id="experiences"
      className="bg-[#F8F5EF] text-[#241B1A] py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-4 lg:sticky lg:top-28 space-y-5"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#78816A] font-semibold">
              EXPERIENCES &amp; HOSPITALITY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#241B1A] leading-[1.12]">
              {DINING_EXPERIENCES.heading}
            </h2>
            <div className="w-14 h-[2px] bg-[#C66B4E]" aria-hidden="true" />
            <p className="text-base text-[#77716C] leading-relaxed">
              {DINING_EXPERIENCES.description}
            </p>

            <div className="pt-4 border-t border-[#D7B77C]/35 flex items-start gap-3 text-sm text-[#241B1A]/85">
              <HeartHandshake
                className="w-5 h-5 text-[#C66B4E] shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                Attentive, unhurried service across both our boutique rooms and
                our dining room.
              </p>
            </div>
          </motion.div>

          {/* Right Varied Editorial List */}
          <div className="lg:col-span-8 space-y-10">
            {DINING_EXPERIENCES.highlights.map((item, idx) => {
              const Icon = EXPERIENCE_ICONS[idx % EXPERIENCE_ICONS.length];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: idx * 0.1 }}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-white border border-[#D7B77C]/30 p-5 sm:p-6 hover:border-[#C66B4E]/50 transition-colors duration-300"
                >
                  <div className="sm:col-span-5 overflow-hidden aspect-[3/2] bg-[#241B1A]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold">
                      <Icon className="w-4 h-4 text-[#78816A]" aria-hidden="true" />
                      <span>{item.number}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium group-hover:text-[#C66B4E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#77716C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
