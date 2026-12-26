import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GALLERY_PREVIEW } from '../data/homeContent';

export default function GalleryPreview() {
  return (
    <section
      id="gallery"
      className="relative bg-gradient-to-br from-[#642B35] via-[#5A252E] to-[#3E1920] text-[#F5F0E7] py-24 lg:py-36 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#B99A62]/15 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#B99A62]/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B99A62]" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A62] font-medium">
                {GALLERY_PREVIEW.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.15]">
              {GALLERY_PREVIEW.heading}
            </h2>
          </div>

          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-xs uppercase tracking-[0.2em] font-semibold text-white hover:border-[#B99A62] hover:bg-white/15 hover:-translate-y-0.5 transition-all self-start sm:self-auto"
          >
            <span>{GALLERY_PREVIEW.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 lg:gap-6 auto-rows-[240px] lg:auto-rows-[260px]">
          {GALLERY_PREVIEW.tiles.map((tile, idx) => (
            <motion.figure
              key={tile.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl border border-white/15 hover:border-[#B99A62]/60 bg-[#211B1B] shadow-lg transition-all duration-500 ${tile.span}`}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#211B1B]/80 via-[#211B1B]/10 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-500"
              />
              <figcaption className="absolute bottom-3.5 left-3.5 right-3.5 px-4 py-2.5 rounded-xl bg-[#211B1B]/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <span className="font-serif text-lg sm:text-xl text-white tracking-wide">
                  {tile.caption}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[2px] w-6 rounded-full bg-[#B99A62] opacity-80 group-hover:w-10 transition-all duration-300"
                />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
