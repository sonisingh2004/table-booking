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
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#211B1B]">
      <Navbar />

      <main className="flex-1">
        {/* Section A — Hero */}
        <PageHero
          eyebrow={hero.eyebrow}
          heading={hero.heading}
          description={hero.intro}
          image={hero.image}
          imageAlt={hero.imageAlt}
        />

        {/* Section B — Restaurant Introduction */}
        <section className="py-20 lg:py-32 bg-[#F5F0E7] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 relative"
              >
                <div className="overflow-hidden aspect-[3/4] max-w-lg mx-auto lg:mx-0 shadow-xl">
                  <img
                    src={introduction.image}
                    alt={introduction.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-5 -right-5 lg:right-8 w-32 h-32 border border-[#B99A62]/45 pointer-events-none"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 lg:pl-6"
              >
                <p className="text-xs uppercase tracking-[0.26em] text-[#642B35] font-semibold mb-4">
                  {introduction.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211B1B] leading-[1.15] mb-6">
                  {introduction.heading}
                </h2>
                <div className="w-16 h-[1px] bg-[#B99A62] mb-7" aria-hidden="true" />
                <div className="space-y-5 text-base sm:text-lg text-[#77716C] leading-relaxed">
                  {introduction.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section C — Dining Philosophy */}
        <section className="py-20 lg:py-28 bg-[#211B1B] text-[#F5F0E7] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl mb-16"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-8 bg-[#B99A62]" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.26em] text-[#B99A62] font-medium">
                  {philosophy.eyebrow}
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.15]">
                {philosophy.heading}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {philosophy.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.id] || UtensilsCrossed;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-t border-[#B99A62]/30 pt-8"
                  >
                    <Icon
                      className="w-6 h-6 text-[#B99A62] mb-5"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F5F0E7]/75 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section D — Dining Atmosphere */}
        <section className="py-20 lg:py-32 bg-[#F5F0E7] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl mb-14"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-[#642B35] font-semibold mb-4">
                {atmosphere.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211B1B] leading-[1.15] mb-5">
                {atmosphere.heading}
              </h2>
              <p className="text-base sm:text-lg text-[#77716C] leading-relaxed">
                {atmosphere.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
                className="lg:col-span-8 overflow-hidden aspect-[16/10] shadow-md"
              >
                <img
                  src={atmosphere.wideImage}
                  alt={atmosphere.wideAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.1 }}
                  className="overflow-hidden aspect-[3/2] shadow-md"
                >
                  <img
                    src={atmosphere.portraitImage}
                    alt={atmosphere.portraitAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.2 }}
                  className="overflow-hidden aspect-[3/2] shadow-md"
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

        {/* Section E — Reservation CTA */}
        <ReservationCTA />
      </main>

      <Footer />
    </div>
  );
}
