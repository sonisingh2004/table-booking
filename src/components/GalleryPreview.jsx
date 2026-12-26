import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PREVIEW } from '../data/homeContent';

export default function GalleryPreview() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const tiles = GALLERY_PREVIEW.tiles;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + tiles.length) % tiles.length
    );
  }, [tiles.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % tiles.length));
  }, [tiles.length]);

  useEffect(() => {
    if (lightboxIndex === null) {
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
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeTile = lightboxIndex !== null ? tiles[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#241B1A] text-[#F8F5EF] py-24 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D7B77C] font-medium mb-3">
              {GALLERY_PREVIEW.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.15]">
              {GALLERY_PREVIEW.heading}
            </h2>
          </div>

          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-[#F8F5EF] hover:text-[#D7B77C] transition-colors self-start sm:self-auto"
          >
            <span className="border-b border-[#D7B77C]/60 pb-1">
              {GALLERY_PREVIEW.ctaLabel}
            </span>
            <ArrowRight className="w-4 h-4 text-[#C66B4E] transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </motion.div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 lg:gap-6 auto-rows-[240px] lg:auto-rows-[260px]">
          {tiles.map((tile, idx) => (
            <motion.figure
              key={tile.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden border border-[#D7B77C]/20 bg-[#1B1413] ${tile.span}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${tile.caption} in gallery viewer`}
                className="w-full h-full block text-left cursor-pointer focus-visible:outline-none"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#241B1A]/80 via-[#241B1A]/10 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-500"
                />
                <figcaption className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="font-serif text-lg sm:text-xl text-white tracking-wide">
                    {tile.caption}
                  </span>
                  <span className="p-2 bg-[#241B1A]/75 border border-[#D7B77C]/40 text-[#F8F5EF] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Inline Lightbox */}
      <AnimatePresence>
        {activeTile && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeTile.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#150F0E]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 p-3 text-[#F8F5EF] hover:text-[#D7B77C] transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 z-20 p-3 bg-[#241B1A]/85 border border-[#D7B77C]/30 text-[#F8F5EF] hover:text-[#D7B77C] cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={activeTile.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={activeTile.image}
                alt={activeTile.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain border border-[#D7B77C]/25 shadow-2xl"
              />
              <p className="font-serif text-2xl text-white mt-4">
                {activeTile.caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 z-20 p-3 bg-[#241B1A]/85 border border-[#D7B77C]/30 text-[#F8F5EF] hover:text-[#D7B77C] cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
