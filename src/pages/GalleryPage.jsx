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
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#211B1B]">
      <Navbar />

      <main className="flex-1">
        {/* Section A — Gallery Hero */}
        <PageHero
          eyebrow={GALLERY_HERO.eyebrow}
          heading={GALLERY_HERO.heading}
          description={GALLERY_HERO.description}
          image={GALLERY_HERO.image}
          imageAlt={GALLERY_HERO.imageAlt}
        />

        {/* Category Filter Bar */}
        <div className="sticky top-[60px] sm:top-[64px] z-30 bg-[#F5F0E7]/95 backdrop-blur-md border-b border-[#B99A62]/25">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              role="tablist"
              aria-label="Gallery Categories"
              className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-4 no-scrollbar"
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
                    className={`relative shrink-0 px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'text-[#F5F0E7]'
                        : 'text-[#211B1B]/75 hover:text-[#642B35]'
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

        {/* Section B — Editorial Gallery Grid */}
        <section className="py-16 lg:py-24 bg-[#F5F0E7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 lg:gap-6 auto-rows-[250px] lg:auto-rows-[270px]"
              >
                {filteredItems.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: (idx % 6) * 0.06 }}
                    className={`group relative overflow-hidden rounded-2xl bg-[#211B1B] border border-[#B99A62]/20 hover:border-[#B99A62]/60 shadow-md hover:shadow-2xl transition-all duration-500 ${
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
                        className="absolute inset-0 bg-gradient-to-t from-[#211B1B]/80 via-[#211B1B]/10 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-500"
                      />
                      <figcaption className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B99A62] mb-1">
                            {item.category}
                          </span>
                          <span className="font-serif text-lg sm:text-xl text-white tracking-wide">
                            {item.title}
                          </span>
                        </div>
                        <span className="p-2 bg-[#211B1B]/70 border border-[#B99A62]/40 text-[#F5F0E7] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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

        {/* Section D — Reservation CTA */}
        <ReservationCTA />
      </main>

      <Footer />

      {/* Section C — Interactive Lightbox */}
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
            className="fixed inset-0 z-50 bg-[#120E0E]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 p-3 text-[#F5F0E7] hover:text-[#B99A62] transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Previous Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-20 p-3 bg-[#211B1B]/80 border border-[#B99A62]/30 text-[#F5F0E7] hover:text-[#B99A62] hover:border-[#B99A62] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image Container */}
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
                className="max-h-[74vh] w-auto max-w-full object-contain border border-[#B99A62]/25 shadow-2xl"
              />
              <div className="mt-4 text-center px-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A62] mb-1">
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

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-20 p-3 bg-[#211B1B]/80 border border-[#B99A62]/30 text-[#F5F0E7] hover:text-[#B99A62] hover:border-[#B99A62] transition-colors cursor-pointer"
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
