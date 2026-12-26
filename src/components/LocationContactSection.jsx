import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, MapPin, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

export default function LocationContactSection() {
  const { name, addressLine, fullLocation, phone, email, mapsEmbedUrl } =
    RESTAURANT_INFO;

  return (
    <section
      id="contact-section"
      className="bg-[#F8F5EF] text-[#241B1A] py-24 lg:py-32 overflow-hidden"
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
            <p className="text-xs uppercase tracking-[0.26em] text-[#C66B4E] font-semibold">
              VISIT US
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#241B1A] leading-[1.15]">
              Find Us in Bhubaneswar.
            </h2>
            <div className="w-14 h-[2px] bg-[#D7B77C]" aria-hidden="true" />

            <div className="space-y-4 text-sm sm:text-base text-[#77716C] pt-2">
              <p className="flex items-start gap-3 text-[#241B1A]">
                <MapPin
                  className="w-5 h-5 text-[#C66B4E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium">{name}</strong>
                  <br />
                  {addressLine ? `${addressLine}, ${fullLocation}` : fullLocation}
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
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#241B1A] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C66B4E] transition-colors"
              >
                <BedDouble className="w-4 h-4 text-[#D7B77C] group-hover:text-white" aria-hidden="true" />
                <span>Hotel Enquiry</span>
              </Link>

              <Link
                to="/reservation"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C66B4E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#241B1A] transition-colors"
              >
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>Restaurant Enquiry</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#241B1A]/30 text-xs uppercase tracking-[0.18em] font-semibold text-[#241B1A] hover:border-[#C66B4E] hover:text-[#C66B4E] transition-colors"
              >
                <span>Contact Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Map or Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="bg-white border border-[#D7B77C]/40 overflow-hidden shadow-sm">
              {mapsEmbedUrl ? (
                <iframe
                  title={`${name} Location Map`}
                  src={mapsEmbedUrl}
                  className="w-full h-[340px] sm:h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="py-20 px-8 text-center bg-gradient-to-br from-[#F8F5EF] to-white">
                  <MapPin
                    className="w-8 h-8 text-[#C66B4E] mx-auto mb-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#78816A] font-semibold mb-2">
                    LOCATION MAP
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#241B1A] mb-3">
                    {name} — {fullLocation}
                  </h3>
                  <p className="text-sm text-[#77716C] max-w-md mx-auto leading-relaxed">
                    Interactive Google Maps embed will appear here once verified
                    street coordinates are configured.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
