import { motion } from 'framer-motion';

export default function PageHero({
  eyebrow,
  heading,
  description,
  image,
  imageAlt,
  variant = 'charcoal',
}) {
  const bgClass = variant === 'burgundy' ? 'bg-[#642B35]' : 'bg-[#211B1B]';

  return (
    <section
      className={`relative min-h-[46vh] sm:min-h-[52vh] flex items-end overflow-hidden ${bgClass} pt-32 pb-16 sm:pb-20`}
    >
      {image && (
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src={image}
            alt={imageAlt || heading}
            className="w-full h-full object-cover object-center opacity-50"
          />
        </motion.div>
      )}

      <div
        aria-hidden="true"
        className={`absolute inset-0 z-10 ${
          variant === 'burgundy'
            ? 'bg-gradient-to-t from-[#642B35] via-[#642B35]/75 to-[#211B1B]/70'
            : 'bg-gradient-to-t from-[#211B1B] via-[#211B1B]/70 to-[#211B1B]/55'
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#B99A62]/15 blur-3xl z-10 pointer-events-none"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#B99A62]/30 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B99A62]" />
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B99A62] font-medium">
              {eyebrow}
            </p>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.1] mb-4">
            {heading}
          </h1>
          {description && (
            <p className="text-base sm:text-lg text-[#F5F0E7]/85 max-w-2xl leading-relaxed font-light">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
