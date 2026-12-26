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
import Footer from '../components/Footer';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import exterior from '../assets/images/real/exterior.jpg';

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
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#241B1A]">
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
        <section className="py-20 lg:py-32 bg-[#F8F5EF]">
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
                  <p className="text-xs uppercase tracking-[0.26em] text-[#C66B4E] font-semibold mb-3">
                    01 — GET IN TOUCH
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#241B1A] mb-4">
                    {name}
                  </h2>
                  <div className="w-16 h-[2px] bg-[#D7B77C]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Address */}
                  <div className="border-t border-[#D7B77C]/45 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#78816A] font-semibold mb-2">
                      <MapPin className="w-4 h-4 text-[#C66B4E]" aria-hidden="true" />
                      <span>Location</span>
                    </div>
                    <p className="text-base text-[#241B1A] leading-relaxed">
                      {fullLocation}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="border-t border-[#D7B77C]/45 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#78816A] font-semibold mb-2">
                      <Phone className="w-4 h-4 text-[#C66B4E]" aria-hidden="true" />
                      <span>Telephone</span>
                    </div>
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className="text-lg font-medium text-[#241B1A] hover:text-[#C66B4E] transition-colors"
                      >
                        {phone}
                      </a>
                    )}
                  </div>

                  {/* Social Links (only rendered when configured) */}
                  {socialLinks.length > 0 && (
                    <div className="border-t border-[#D7B77C]/45 pt-5 sm:col-span-2">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#78816A] font-semibold mb-2">
                        Social Channels
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {socialLinks.map((social) => (
                          <a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-[#241B1A] underline decoration-[#D7B77C] underline-offset-4 hover:text-[#C66B4E]"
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
                    className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C66B4E] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#241B1A] transition-colors"
                  >
                    <span>Reserve a Table</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/hotel-booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#241B1A] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C66B4E] transition-colors"
                  >
                    <span>Book a Room</span>
                  </Link>

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#241B1A]/30 text-xs uppercase tracking-[0.2em] font-semibold text-[#241B1A] hover:border-[#C66B4E] hover:text-[#C66B4E] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call Us</span>
                    </a>
                  )}

                  {mapsDirectionsUrl && (
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#241B1A]/30 text-xs uppercase tracking-[0.2em] font-semibold text-[#241B1A] hover:border-[#C66B4E] hover:text-[#C66B4E] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Get Directions</span>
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
                <div className="bg-[#241B1A] text-[#F8F5EF] p-8 sm:p-10 border border-[#D7B77C]/35 shadow-[0_12px_36px_rgba(36,27,26,0.08)]">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-[#C66B4E]" aria-hidden="true" />
                    <p className="text-xs uppercase tracking-[0.24em] text-[#D7B77C] font-medium">
                      02 — TIMINGS
                    </p>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-6">
                    Opening Hours
                  </h3>

                  <dl className="divide-y divide-[#D7B77C]/20">
                    {hours.map((entry) => (
                      <div
                        key={entry.day}
                        className="py-4 flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#F8F5EF] font-medium">{entry.day}</dt>
                        <dd className="text-[#D7B77C]">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-6 pt-5 border-t border-[#D7B77C]/20 text-xs text-[#F8F5EF]/65 leading-relaxed">
                    {hoursNote}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Location Map */}
        <section className="pb-24 bg-[#F8F5EF]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="border border-[#D7B77C]/45 bg-white overflow-hidden shadow-md"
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
