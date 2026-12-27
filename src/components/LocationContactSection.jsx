import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, BedDouble, MapPin, UtensilsCrossed } from 'lucide-react';
import { RevealLine, RevealMask } from './RevealText';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

export default function LocationContactSection() {
  const { name, fullLocation, phone, email, mapsEmbedUrl } = RESTAURANT_INFO;
  const mapWrapRef = useRef(null);
  const isMapInView = useInView(mapWrapRef, {
    once: true,
    amount: 0.2,
    margin: '0px 0px -60px 0px',
  });

  return (
    <section
      id="contact-section"
      className="bg-[#F4EDE2] text-[#211914] py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Info & Separate Hotel / Restaurant Enquiry CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 space-y-6"
          >
            <RevealMask>
              <p className="text-xs uppercase tracking-[0.26em] text-[#B96649] font-semibold">
                VISIT US
              </p>
            </RevealMask>
            <RevealMask delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#211914] leading-[1.15]">
                Find Us in Bhubaneswar.
              </h2>
            </RevealMask>
            <RevealLine className="w-14 h-[2px] bg-[#C9A96B]" />

            <div className="space-y-4 text-sm sm:text-base text-[#77716C] pt-2">
              <p className="flex items-start gap-3 text-[#211914]">
                <MapPin
                  className="w-5 h-5 text-[#B96649] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium">{name}</strong>
                  <br />
                  {fullLocation}
                </span>
              </p>

              {(phone || email) ? (
                <div className="space-y-1 pl-8 text-sm">
                  {phone && <p>Telephone: {phone}</p>}
                  {email && <p>Email: {email}</p>}
                </div>
              ) : (
                <p className="pl-8 text-xs italic text-[#77716C]">
                  Verified telephone, email, and street address will be updated in
                  the Contact configuration.
                </p>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-3.5">
              <Link
                to="/hotel-booking"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#211914] bg-[#211914] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B96649] hover:border-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shine"
                />
                <BedDouble className="relative w-4 h-4 text-[#C9A96B] group-hover:text-white transition-colors" aria-hidden="true" />
                <span className="relative">Hotel Enquiry</span>
              </Link>

              <Link
                to="/reservation"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#B96649] bg-[#B96649] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#211914] hover:border-[#211914] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-btn-shine"
                />
                <UtensilsCrossed className="relative w-4 h-4" aria-hidden="true" />
                <span className="relative">Restaurant Enquiry</span>
              </Link>

              <Link
                to="/contact"
                className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914]/35 bg-white/60 backdrop-blur-sm text-xs uppercase tracking-[0.18em] font-semibold text-[#211914] hover:border-[#B96649] hover:text-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C9A96B]/30 to-transparent animate-btn-shine"
                />
                <span className="relative">Contact Page</span>
                <ArrowRight className="relative w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Map or Location Card with Curtain Reveal */}
          <div ref={mapWrapRef} className="lg:col-span-6">
            <motion.div
              initial={{ clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }}
              animate={
                isMapInView
                  ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                  : { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.08 }
              }
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#C9A96B]/55 overflow-hidden shadow-[0_24px_50px_-18px_rgba(33,25,20,0.3)]"
            >
              {mapsEmbedUrl ? (
                <iframe
                  title={`${name} Location Map`}
                  src={mapsEmbedUrl}
                  className="w-full h-[340px] sm:h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="py-20 px-8 text-center bg-gradient-to-br from-[#F4EDE2] to-white">
                  <MapPin
                    className="w-8 h-8 text-[#B96649] mx-auto mb-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#777B68] font-semibold mb-2">
                    LOCATION MAP
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#211914] mb-3">
                    {name} — {fullLocation}
                  </h3>
                  <p className="text-sm text-[#77716C] max-w-md mx-auto leading-relaxed">
                    Interactive Google Maps embed will appear here once verified
                    street coordinates are configured.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
