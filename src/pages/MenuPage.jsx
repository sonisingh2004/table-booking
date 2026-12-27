import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, Search, Sparkles, X } from 'lucide-react';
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
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (vegOnly && !item.isVegetarian) {
        return false;
      }
      if (query) {
        return (
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [activeCategory, vegOnly, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE2] text-[#211914]">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow={MENU_HERO.eyebrow}
          heading={MENU_HERO.heading}
          description={MENU_HERO.description}
          image={MENU_HERO.image}
          imageAlt={MENU_HERO.imageAlt}
        />

        {/* House Specials Spotlight — Immediately Scannable */}
        <section
          aria-label="House Specials"
          className="bg-[#211914] text-[#F4EDE2] py-12 lg:py-16 border-b border-[#C9A96B]/25"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#C9A96B] font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#B96649]" aria-hidden="true" />
              <span>HOUSE SPECIALS AT A GLANCE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FEATURED_SPECIALTIES.map((spec, idx) => (
                <motion.article
                  key={spec.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="group flex gap-5 items-center border-t border-[#C9A96B]/25 pt-5"
                >
                  <div className="w-24 h-24 shrink-0 overflow-hidden bg-[#18120E]">
                    <img
                      src={spec.image}
                      alt={spec.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-1 truncate">
                      0{idx + 1} &bull; {spec.eyebrow}
                    </p>
                    <h2 className="font-serif text-xl sm:text-2xl text-white font-medium leading-snug mb-1 group-hover:text-[#C9A96B] transition-colors">
                      {spec.name}
                    </h2>
                    <p className="text-xs text-[#F4EDE2]/70 line-clamp-2 leading-relaxed">
                      {spec.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Sticky Horizontal Category Navigation + Search & Veg Filter */}
        <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#F4EDE2]/95 backdrop-blur-md border-b border-[#C9A96B]/35">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="relative z-0 flex items-center gap-2 sm:gap-3 overflow-x-auto py-0.5 no-scrollbar"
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
                    className={`relative z-10 shrink-0 px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-[#211914]/75 hover:text-[#B96649]'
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
                        className="absolute inset-0 rounded-full bg-[#211914] -z-10 shadow-sm"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="relative flex-1 sm:w-56">
                <Search
                  className="w-3.5 h-3.5 text-[#77716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  aria-label="Search menu dishes"
                  className="w-full pl-9 pr-8 py-2 rounded-full bg-white/80 border border-[#C9A96B]/40 text-xs text-[#211914] placeholder:text-[#77716C] focus:border-[#B96649] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear dish search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#77716C] hover:text-[#211914] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => setVegOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer shrink-0 ${
                  vegOnly
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white/80 text-[#211914]/80 border-[#C9A96B]/40 hover:border-emerald-700 hover:text-emerald-800'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Veg Only</span>
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Menu Ledger */}
        <section className="py-16 lg:py-24 bg-[#F4EDE2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#C9A96B]/40">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#B96649] font-semibold mb-1.5">
                  {activeCategory === 'All' ? 'COMPLETE SELECTION' : activeCategory}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#211914]">
                  Shakti Swaad Menu
                </h2>
              </div>
              <p className="text-xs text-[#77716C] italic max-w-sm">
                Prices reflect published Swiggy/listing rates (₹90–₹249+); full
                dine-in menu &amp; availability confirmed at the restaurant.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {filteredItems.length === 0 ? (
                <motion.div
                  key="empty-menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center bg-white/60 border border-[#C9A96B]/30 rounded-2xl"
                >
                  <p className="font-serif text-2xl text-[#211914] mb-2">
                    No matching dishes found
                  </p>
                  <p className="text-sm text-[#77716C] mb-6">
                    Try clearing your search or switching back to all categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setVegOnly(false);
                      setSearchQuery('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#211914] text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B96649] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeCategory}-${vegOnly}-${searchQuery}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-2"
                >
                  {filteredItems.map((dish, idx) => (
                  <motion.article
                    key={dish.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      delay: (idx % 4) * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group py-6 border-b border-[#C9A96B]/35 flex gap-5 items-start"
                  >
                    {dish.image && (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden bg-[#211914]">
                        <img
                          src={dish.image}
                          alt={dish.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4 mb-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-sm text-[#B96649]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#777B68] font-semibold">
                            {dish.category}
                          </span>
                          {dish.isVegetarian && (
                            <span
                              title="Vegetarian"
                              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-emerald-800 bg-emerald-900/10 px-2 py-0.5"
                            >
                              <Leaf className="w-2.5 h-2.5" aria-hidden="true" />
                              Veg
                            </span>
                          )}
                        </div>

                        {dish.price !== null && (
                          <span className="shrink-0 font-serif text-lg sm:text-xl font-medium text-[#B96649]">
                            {dish.price}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#211914] group-hover:text-[#B96649] transition-colors mb-1.5">
                        {dish.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#77716C] leading-relaxed">
                        {dish.description}
                      </p>
                    </div>
                  </motion.article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Reservation CTA */}
        <section className="py-20 lg:py-24 bg-[#211914] text-white text-center border-t border-[#C9A96B]/25">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#C9A96B] font-medium mb-3">
                JOIN US FOR DINNER
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal mb-4">
                Found Your Favourites?
              </h2>
              <p className="text-base sm:text-lg text-[#F4EDE2]/80 leading-relaxed mb-8 font-light">
                Reserve your table at Shakti Swaad, Shakti Heritage Inn,
                Bhubaneswar.
              </p>
              <Link
                to="/reservation"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 bg-[#B96649] text-white text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C9A96B] hover:text-[#211914] hover:-translate-y-0.5 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_28px_-10px_rgba(185,102,73,0.75)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-btn-shine"
                />
                <span className="relative">Reserve a Table</span>
                <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
