import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import TiltCard from '../components/TiltCard';
import Footer from '../components/Footer';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import exterior from '../assets/images/real/heritage.png';

export default function ContactPage() {
  const {
    name,
    fullLocation,
    phone,
    mapsDirectionsUrl,
    mapsEmbedUrl,
    socialLinks,
    hours,
    hoursNote,
  } = RESTAURANT_INFO;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE2] text-[#211914]">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="CONTACT & LOCATION"
          heading="We'd Love to Welcome You."
          description="Planning your next stay or dining experience? Connect with us in Bapuji Nagar, Bhubaneswar."
          image={exterior}
          imageAlt="Shakti Heritage Inn exterior in Bapuji Nagar, Bhubaneswar"
        />

        {/* Editorial Contact & Hours Split */}
        <section className="py-20 lg:py-32 bg-[#F4EDE2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
                className="lg:col-span-7 space-y-10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#B96649] font-semibold mb-3">
                    01 — GET IN TOUCH
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#211914] mb-4">
                    {name}
                  </h2>
                  <div className="w-16 h-[2px] bg-[#C9A96B]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Address */}
                  <div className="border-t border-[#C9A96B]/45 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#777B68] font-semibold mb-2">
                      <MapPin className="w-4 h-4 text-[#B96649]" aria-hidden="true" />
                      <span>Location</span>
                    </div>
                    <p className="text-base text-[#211914] leading-relaxed">
                      {fullLocation}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="border-t border-[#C9A96B]/45 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#777B68] font-semibold mb-2">
                      <Phone className="w-4 h-4 text-[#B96649]" aria-hidden="true" />
                      <span>Telephone</span>
                    </div>
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className="text-lg font-medium text-[#211914] hover:text-[#B96649] transition-colors"
                      >
                        {phone}
                      </a>
                    )}
                  </div>

                  {/* Social Links (only rendered when configured) */}
                  {socialLinks.length > 0 && (
                    <div className="border-t border-[#C9A96B]/45 pt-5 sm:col-span-2">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#777B68] font-semibold mb-2">
                        Social Channels
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {socialLinks.map((social) => (
                          <a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-[#211914] underline decoration-[#C9A96B] underline-offset-4 hover:text-[#B96649]"
                          >
                            {social.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Actions — Balanced 2x2 Grid */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
                  <Link
                    to="/reservation"
                    className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#B96649] bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#211914] hover:border-[#211914] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-btn-shine"
                    />
                    <span className="relative">Reserve a Table</span>
                    <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/hotel-booking"
                    className="btn-border-shine group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914] bg-[#211914] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B96649] hover:border-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shine"
                    />
                    <span className="relative">Book a Room</span>
                  </Link>

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="btn-border-shine relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914]/30 bg-white/60 backdrop-blur-sm text-xs uppercase tracking-[0.2em] font-semibold text-[#211914] hover:border-[#B96649] hover:text-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C9A96B]/30 to-transparent animate-btn-shine"
                      />
                      <Phone className="relative w-3.5 h-3.5" aria-hidden="true" />
                      <span className="relative">Call Us</span>
                    </a>
                  )}

                  {mapsDirectionsUrl && (
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-border-shine relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914]/30 bg-white/60 backdrop-blur-sm text-xs uppercase tracking-[0.2em] font-semibold text-[#211914] hover:border-[#B96649] hover:text-[#B96649] hover:-translate-y-0.5 transition-all duration-300 ease-out"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C9A96B]/30 to-transparent animate-btn-shine"
                      />
                      <Navigation className="relative w-3.5 h-3.5" aria-hidden="true" />
                      <span className="relative">Get Directions</span>
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Restaurant & Hotel Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <TiltCard maxTilt={4}>
                  <div className="btn-border-shine relative overflow-hidden bg-[#211914] text-[#F4EDE2] p-8 sm:p-10 border border-[#C9A96B]/35 shadow-[0_24px_56px_-18px_rgba(33,25,20,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-5 h-5 text-[#B96649]" aria-hidden="true" />
                      <p className="text-xs uppercase tracking-[0.24em] text-[#C9A96B] font-medium">
                        02 — TIMINGS
                      </p>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-6">
                      Opening Hours
                    </h3>

                    <dl className="divide-y divide-[#C9A96B]/20">
                      {hours.map((entry) => (
                        <div
                          key={entry.day}
                          className="py-4 flex items-center justify-between gap-4 text-sm"
                        >
                          <dt className="text-[#F4EDE2] font-medium">{entry.day}</dt>
                          <dd className="text-[#C9A96B]">{entry.time}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-6 pt-5 border-t border-[#C9A96B]/20 text-xs text-[#F4EDE2]/65 leading-relaxed">
                      {hoursNote}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Location Map */}
        <section className="pb-24 bg-[#F4EDE2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="border border-[#C9A96B]/45 bg-white overflow-hidden shadow-md"
            >
              {mapsEmbedUrl && (
                <iframe
                  title={`${name} Location Map`}
                  src={mapsEmbedUrl}
                  className="w-full h-[380px] sm:h-[460px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
