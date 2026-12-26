import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SAMPLE_ROOMS } from '../data/hotelData';
import expGathering from '../assets/images/exp-gathering.jpg';
import gallery1 from '../assets/images/gallery-1.jpg';

export default function StayExperienceSection() {
  return (
    <section
      id="stay"
      className="bg-[#F8F5EF] text-[#241B1A] py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Asymmetric Editorial Header & Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#78816A] font-semibold">
              THE STAY EXPERIENCE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#241B1A] leading-[1.08]">
              Restful Spaces, Thoughtfully Composed.
            </h2>
            <div className="w-16 h-[2px] bg-[#D7B77C]" aria-hidden="true" />
            <p className="text-base sm:text-lg text-[#77716C] leading-relaxed">
              Designed as a calm sanctuary in Bhubaneswar, Shakti Heritage Inn
              pairs warm natural textures with quiet, unhurried hospitality—whether
              you are visiting for a weekend retreat or an extended stay.
            </p>

            <div className="pt-2">
              <Link
                to="/hotel-booking"
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#241B1A] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C66B4E] transition-colors duration-300"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4 text-[#D7B77C] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Asymmetric Overlapping Photo Composition */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-end">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-8 overflow-hidden aspect-[4/3] shadow-lg group"
            >
              <img
                src={expGathering}
                alt="Warmly lit contemporary interior lounge at Shakti Heritage Inn"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-4 overflow-hidden aspect-[3/4] shadow-lg group"
            >
              <img
                src={gallery1}
                alt="Warm brass pendant lanterns and carved wood archways"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
          </div>
        </div>

        {/* Varied Editorial Room Concept Preview (Non-identical rhythm) */}
        <div className="border-t border-[#D7B77C]/35 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C66B4E] font-semibold mb-1.5">
                ACCOMMODATION CONCEPTS (SAMPLE)
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
                Spaces Tailored to Your Stay
              </h3>
            </div>
            <p className="text-xs text-[#77716C] italic">
              Sample room concepts — verified specifications &amp; tariffs to be confirmed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {SAMPLE_ROOMS.map((room, idx) => {
              const colSpan =
                idx === 0
                  ? 'md:col-span-5'
                  : idx === 1
                    ? 'md:col-span-4 md:mt-8'
                    : 'md:col-span-3';
              const aspect =
                idx === 0
                  ? 'aspect-[4/3]'
                  : idx === 1
                    ? 'aspect-[4/4]'
                    : 'aspect-[3/4]';

              return (
                <motion.article
                  key={room.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: idx * 0.1 }}
                  className={`group flex flex-col ${colSpan}`}
                >
                  <Link to="/hotel-booking" className="block">
                    <div className={`overflow-hidden ${aspect} bg-[#241B1A] mb-4 shadow-sm`}>
                      <img
                        src={room.images[0].src}
                        alt={room.images[0].alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#78816A] font-semibold">
                      {room.category}
                    </span>
                    <h4 className="font-serif text-2xl text-[#241B1A] font-medium mt-1 mb-2 group-hover:text-[#C66B4E] transition-colors">
                      {room.name}
                    </h4>
                    <p className="text-sm text-[#77716C] leading-relaxed">
                      {room.shortDescription}
                    </p>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
