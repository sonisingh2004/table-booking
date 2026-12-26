import { motion } from 'framer-motion';
import { HeartHandshake, UtensilsCrossed, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import ReservationCTA from '../components/ReservationCTA';
import Footer from '../components/Footer';
import { ABOUT_PAGE_CONTENT } from '../data/aboutData';

const PILLAR_ICONS = {
  hospitality: HeartHandshake,
  flavours: UtensilsCrossed,
  moments: Users,
};

export default function AboutPage() {
  const { hero, introduction, philosophy, atmosphere } = ABOUT_PAGE_CONTENT;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#241B1A]">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow={hero.eyebrow}
          heading={hero.heading}
          description={hero.intro}
          image={hero.image}
          imageAlt={hero.imageAlt}
        />

        {/* 01 — Editorial Introduction */}
        <section className="py-24 lg:py-36 bg-[#F8F5EF] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ clipPath: 'inset(6% 0 6% 0)', opacity: 0.7 }}
                whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 relative"
              >
                <div className="overflow-hidden aspect-[3/4] max-w-lg mx-auto lg:mx-0 shadow-2xl">
                  <img
                    src={introduction.image}
                    alt={introduction.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover scale-[1.28] origin-[66%_48%]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-5 -right-5 lg:right-8 w-36 h-36 border border-[#D7B77C]/50 pointer-events-none"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="lg:col-span-6 lg:pl-6"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-7xl sm:text-8xl text-[#C66B4E]/35 leading-none select-none block mb-2"
                >
                  01
                </span>
                <p className="text-xs uppercase tracking-[0.26em] text-[#C66B4E] font-semibold mb-4">
                  {introduction.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#241B1A] leading-[1.12] mb-6">
                  {introduction.heading}
                </h2>
                <div className="w-16 h-[2px] bg-[#D7B77C] mb-7" aria-hidden="true" />
                <div className="space-y-5 text-base sm:text-lg text-[#4F4844] leading-relaxed">
                  {introduction.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02 — Property Highlights (Typographic Editorial Rows) */}
        <section className="py-24 lg:py-32 bg-[#241B1A] text-[#F8F5EF] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75 }}
                className="lg:col-span-5 lg:sticky lg:top-28"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-7xl text-[#D7B77C]/20 leading-none select-none block mb-2"
                >
                  02
                </span>
                <p className="text-xs uppercase tracking-[0.26em] text-[#D7B77C] font-medium mb-4">
                  {philosophy.eyebrow}
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-[1.1]">
                  {philosophy.heading}
                </h2>
              </motion.div>

              <div className="lg:col-span-7 divide-y divide-[#D7B77C]/25 border-y border-[#D7B77C]/25">
                {philosophy.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[pillar.id] || UtensilsCrossed;
                  return (
                    <motion.div
                      key={pillar.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.7, delay: idx * 0.1 }}
                      className="py-8 sm:py-10 flex items-start gap-6 group"
                    >
                      <Icon
                        className="w-6 h-6 text-[#C66B4E] shrink-0 mt-1"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-2 group-hover:text-[#D7B77C] transition-colors">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#F8F5EF]/75 leading-relaxed font-light">
                          {pillar.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 03 — Asymmetric Space Collage */}
        <section className="py-24 lg:py-36 bg-[#F8F5EF] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16"
            >
              <div className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.26em] text-[#78816A] font-semibold mb-3">
                  03 — {atmosphere.eyebrow}
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#241B1A] leading-[1.1]">
                  {atmosphere.heading}
                </h2>
              </div>
              <p className="lg:col-span-5 text-base text-[#4F4844] leading-relaxed">
                {atmosphere.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <motion.div
                initial={{ clipPath: 'inset(5% 0 5% 0)', opacity: 0.7 }}
                whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
                className="lg:col-span-8 overflow-hidden aspect-[16/10] shadow-xl"
              >
                <img
                  src={atmosphere.wideImage}
                  alt={atmosphere.wideAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="lg:col-span-4 lg:mt-14 space-y-6 lg:space-y-8">
                <motion.div
                  initial={{ clipPath: 'inset(5% 0 5% 0)', opacity: 0.7 }}
                  whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: 0.1 }}
                  className="overflow-hidden aspect-[3/2] shadow-lg"
                >
                  <img
                    src={atmosphere.portraitImage}
                    alt={atmosphere.portraitAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ clipPath: 'inset(5% 0 5% 0)', opacity: 0.7 }}
                  whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: 0.2 }}
                  className="overflow-hidden aspect-[3/2] shadow-lg"
                >
                  <img
                    src={atmosphere.secondaryImage}
                    alt={atmosphere.secondaryAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <ReservationCTA />
      </main>

      <Footer />
    </div>
  );
}
