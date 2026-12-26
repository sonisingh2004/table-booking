import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import {
  MENU_HERO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  FEATURED_SPECIALTIES,
} from '../data/menuData';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const photoItems = useMemo(
    () => filteredItems.filter((item) => Boolean(item.image)),
    [filteredItems]
  );

  const textItems = useMemo(
    () => filteredItems.filter((item) => !item.image),
    [filteredItems]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#211B1B]">
      <Navbar />

      <main className="flex-1">
        {/* Section A — Menu Hero */}
        <PageHero
          eyebrow={MENU_HERO.eyebrow}
          heading={MENU_HERO.heading}
          description={MENU_HERO.description}
          image={MENU_HERO.image}
          imageAlt={MENU_HERO.imageAlt}
          variant="burgundy"
        />

        {/* Section B — Horizontal Category Navigation */}
        <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#F5F0E7]/95 backdrop-blur-md border-b border-[#B99A62]/25">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-4 no-scrollbar"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative shrink-0 px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'text-[#F5F0E7]'
                        : 'text-[#211B1B]/75 hover:text-[#642B35]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#211B1B] -z-10 shadow-sm"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section C — Food Menu Layout */}
        <section className="py-16 lg:py-24 bg-[#F5F0E7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#B99A62]/25">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#642B35] font-semibold mb-2">
                  {activeCategory === 'All' ? 'COMPLETE SELECTION' : activeCategory}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#211B1B]">
                  Dine-In Offerings
                </h2>
              </div>
              <p className="text-xs text-[#77716C] italic max-w-sm">
                Sample menu structure for visual preview. Final dishes and
                verified pricing will be confirmed with the restaurant.
              </p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-16"
              >
                {/* Photo-featured dishes */}
                {photoItems.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {photoItems.map((dish) => (
                      <article
                        key={dish.id}
                        className="group rounded-2xl bg-white/85 border border-[#B99A62]/25 hover:border-[#B99A62]/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col overflow-hidden"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#211B1B]">
                          <img
                            src={dish.image}
                            alt={dish.imageAlt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[11px] uppercase tracking-[0.2em] text-[#642B35] font-semibold">
                                {dish.category}
                              </span>
                              {dish.isVegetarian && (
                                <span
                                  title="Vegetarian"
                                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-emerald-800 bg-emerald-900/10 px-2 py-0.5"
                                >
                                  <Leaf className="w-3 h-3" aria-hidden="true" />
                                  Veg
                                </span>
                              )}
                            </div>
                            <h3 className="font-serif text-2xl font-medium text-[#211B1B] mb-2">
                              {dish.name}
                            </h3>
                            <p className="text-sm text-[#77716C] leading-relaxed">
                              {dish.description}
                            </p>
                          </div>
                          {dish.price !== null && (
                            <p className="mt-5 pt-4 border-t border-[#B99A62]/20 text-sm font-medium text-[#211B1B]">
                              {dish.price}
                            </p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* Editorial text-based menu entries */}
                {textItems.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8 pt-4">
                    {textItems.map((dish) => (
                      <article
                        key={dish.id}
                        className="pb-6 border-b border-[#B99A62]/25 flex flex-col justify-between"
                      >
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.22em] text-[#642B35] font-semibold block mb-1">
                              {dish.category}
                            </span>
                            <h3 className="font-serif text-2xl font-medium text-[#211B1B]">
                              {dish.name}
                            </h3>
                          </div>
                          <div className="flex items-center gap-3 shrink-0 pt-1">
                            {dish.isVegetarian && (
                              <span
                                title="Vegetarian"
                                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-emerald-800 bg-emerald-900/10 px-2 py-0.5"
                              >
                                <Leaf className="w-3 h-3" aria-hidden="true" />
                                Veg
                              </span>
                            )}
                            {dish.price !== null && (
                              <span className="text-sm font-medium text-[#211B1B]">
                                {dish.price}
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-[#77716C] leading-relaxed">
                          {dish.description}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Section D — Featured Specialties */}
        <section className="py-20 lg:py-28 bg-[#211B1B] text-[#F5F0E7] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
              className="max-w-2xl mb-16"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-8 bg-[#B99A62]" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.26em] text-[#B99A62] font-medium">
                  CHEF’S SELECTION
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.15]">
                Featured Specialties
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {FEATURED_SPECIALTIES.map((spec, idx) => (
                <motion.article
                  key={spec.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="overflow-hidden aspect-[3/4] border border-[#B99A62]/20 mb-6 bg-[#181313]">
                    <img
                      src={spec.image}
                      alt={spec.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#B99A62] mb-2">
                    {spec.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-3">
                    {spec.name}
                  </h3>
                  <p className="text-sm text-[#F5F0E7]/75 leading-relaxed font-light">
                    {spec.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Section E — Reservation CTA */}
        <section className="py-20 lg:py-28 bg-[#642B35] text-white text-center">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#B99A62] font-medium mb-4">
                JOIN US FOR DINNER
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-5">
                Found Your Favourites?
              </h2>
              <p className="text-base sm:text-lg text-[#F5F0E7]/85 leading-relaxed mb-9 font-light">
                Make a reservation and enjoy your dining experience at Shakti
                Heritage Inn.
              </p>
              <Link
                to="/reservation"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#B99A62] text-[#211B1B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F5F0E7] transition-colors"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
