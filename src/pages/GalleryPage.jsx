import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import ReservationCTA from '../components/ReservationCTA';
import Footer from '../components/Footer';
import {
  GALLERY_HERO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
} from '../data/galleryData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE2] text-[#211914]">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow={GALLERY_HERO.eyebrow}
          heading={GALLERY_HERO.heading}
          description={GALLERY_HERO.description}
          image={GALLERY_HERO.image}
          imageAlt={GALLERY_HERO.imageAlt}
        />

        {/* Category Filter Bar */}
        <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#F4EDE2]/95 backdrop-blur-md border-b border-[#C9A96B]/35">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              role="tablist"
              aria-label="Gallery Categories"
              className="relative z-0 flex items-center gap-2 sm:gap-3 overflow-x-auto py-4 no-scrollbar"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    className={`relative z-10 shrink-0 px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-[#211914]/75 hover:text-[#B96649]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-category-pill"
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
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <section className="py-16 lg:py-24 bg-[#F4EDE2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 lg:gap-6 auto-rows-[250px] lg:auto-rows-[280px]"
              >
                {filteredItems.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    initial={{ clipPath: 'inset(5% 0 5% 0)', opacity: 0.65 }}
                    whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      delay: (idx % 6) * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group relative overflow-hidden bg-[#211914] border border-[#C9A96B]/25 hover:border-[#B96649]/60 shadow-md transition-colors duration-500 ${
                      activeCategory === 'All'
                        ? item.span
                        : 'md:col-span-4 md:row-span-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View ${item.title} in lightbox`}
                      className="w-full h-full block text-left cursor-pointer focus-visible:outline-none"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#211914]/85 via-[#211914]/10 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-500"
                      />
                      <figcaption className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C9A96B] mb-1">
                            {item.category}
                          </span>
                          <span className="font-serif text-lg sm:text-xl text-white tracking-wide">
                            {item.title}
                          </span>
                        </div>
                        <span className="p-2 bg-[#211914]/75 border border-[#C9A96B]/40 text-[#F4EDE2] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </figcaption>
                    </button>
                  </motion.figure>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <ReservationCTA />
      </main>

      <Footer />

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#140F0C]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 p-3 text-[#F4EDE2] hover:text-[#C9A96B] transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-20 p-3 bg-[#211914]/85 border border-[#C9A96B]/30 text-[#F4EDE2] hover:text-[#C9A96B] hover:border-[#C9A96B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[74vh] w-auto max-w-full object-contain border border-[#C9A96B]/25 shadow-2xl"
              />
              <div className="mt-4 text-center px-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A96B] mb-1">
                  {activeItem.category}
                </p>
                <p className="font-serif text-2xl text-white">
                  {activeItem.title}
                </p>
                <p className="text-xs text-[#77716C] mt-1">
                  {selectedIndex + 1} / {filteredItems.length}
                </p>
              </div>
            </motion.div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-20 p-3 bg-[#211914]/85 border border-[#C9A96B]/30 text-[#F4EDE2] hover:text-[#C9A96B] hover:border-[#C9A96B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
