import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import aboutTable from '../assets/images/about-table.jpg';

export default function ContactPage() {
  const {
    name,
    addressLine,
    fullLocation,
    phone,
    email,
    mapsDirectionsUrl,
    mapsEmbedUrl,
    socialLinks,
    hours,
    hoursNote,
  } = RESTAURANT_INFO;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#211B1B]">
      <Navbar />

      <main className="flex-1">
        {/* Section A — Contact Hero */}
        <PageHero
          eyebrow="CONTACT & LOCATION"
          heading="We'd Love to Welcome You."
          description="Planning your next dining experience? Get in touch with us."
          image={aboutTable}
          imageAlt="Refined table setting at Shakti Heritage Inn, Bhubaneswar"
        />

        {/* Section B & E — Contact Information & Restaurant Hours */}
        <section className="py-20 lg:py-28 bg-[#F5F0E7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
                className="lg:col-span-7 space-y-10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#642B35] font-semibold mb-3">
                    GET IN TOUCH
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#211B1B] mb-4">
                    {name}
                  </h2>
                  <div className="w-14 h-[1px] bg-[#B99A62]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Address */}
                  <div className="border-t border-[#B99A62]/30 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2">
                      <MapPin className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
                      <span>Location</span>
                    </div>
                    <p className="text-base text-[#211B1B]">
                      {addressLine ? `${addressLine}, ${fullLocation}` : fullLocation}
                    </p>
                    {!addressLine && (
                      <p className="text-xs text-[#77716C] italic mt-1">
                        Exact street address to be updated.
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="border-t border-[#B99A62]/30 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2">
                      <Phone className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
                      <span>Telephone</span>
                    </div>
                    {phone ? (
                      <a
                        href={`tel:${phone}`}
                        className="text-base text-[#211B1B] hover:text-[#642B35] transition-colors"
                      >
                        {phone}
                      </a>
                    ) : (
                      <p className="text-sm text-[#77716C] italic">
                        Verified phone number to be added.
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="border-t border-[#B99A62]/30 pt-5">
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2">
                      <Mail className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
                      <span>Email</span>
                    </div>
                    {email ? (
                      <a
                        href={`mailto:${email}`}
                        className="text-base text-[#211B1B] hover:text-[#642B35] transition-colors"
                      >
                        {email}
                      </a>
                    ) : (
                      <p className="text-sm text-[#77716C] italic">
                        Verified email address to be added.
                      </p>
                    )}
                  </div>

                  {/* Social Links */}
                  <div className="border-t border-[#B99A62]/30 pt-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2">
                      Social Channels
                    </p>
                    {socialLinks.length > 0 ? (
                      <div className="flex flex-wrap gap-4">
                        {socialLinks.map((social) => (
                          <a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-[#211B1B] underline decoration-[#B99A62] underline-offset-4 hover:text-[#642B35]"
                          >
                            {social.label}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#77716C] italic">
                        Official social profiles to be added.
                      </p>
                    )}
                  </div>
                </div>

                {/* Section D — Contact Actions */}
                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    to="/reservation"
                    className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#211B1B] text-[#F5F0E7] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#642B35] transition-colors"
                  >
                    <span>Reserve a Table</span>
                    <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  {phone ? (
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211B1B] hover:border-[#642B35] hover:text-[#642B35] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call Us</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/15 text-xs uppercase tracking-[0.2em] font-medium text-[#77716C] cursor-not-allowed"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call Us (Pending)</span>
                    </span>
                  )}

                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211B1B] hover:border-[#642B35] hover:text-[#642B35] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/15 text-xs uppercase tracking-[0.2em] font-medium text-[#77716C] cursor-not-allowed"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email Us (Pending)</span>
                    </span>
                  )}

                  {mapsDirectionsUrl ? (
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211B1B] hover:border-[#642B35] hover:text-[#642B35] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#211B1B]/15 text-xs uppercase tracking-[0.2em] font-medium text-[#77716C] cursor-not-allowed"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Directions (Pending)</span>
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Section E — Restaurant Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="bg-[#211B1B] text-[#F5F0E7] p-8 sm:p-10 border border-[#B99A62]/30">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-[#B99A62]" aria-hidden="true" />
                    <p className="text-xs uppercase tracking-[0.24em] text-[#B99A62] font-medium">
                      DINING HOURS
                    </p>
                  </div>
                  <h3 className="font-serif text-3xl text-white font-medium mb-6">
                    Opening Hours
                  </h3>

                  <dl className="divide-y divide-[#B99A62]/20">
                    {hours.map((entry) => (
                      <div
                        key={entry.day}
                        className="py-4 flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#F5F0E7] font-medium">{entry.day}</dt>
                        <dd className="text-[#B99A62] italic">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-6 pt-5 border-t border-[#B99A62]/20 text-xs text-[#77716C] leading-relaxed">
                    {hoursNote}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section C — Location Map */}
        <section className="pb-24 bg-[#F5F0E7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="border border-[#B99A62]/35 bg-white/70 overflow-hidden"
            >
              {mapsEmbedUrl ? (
                <iframe
                  title={`${name} Location Map`}
                  src={mapsEmbedUrl}
                  className="w-full h-[380px] sm:h-[440px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="py-20 px-6 text-center bg-[#211B1B]/5">
                  <MapPin
                    className="w-8 h-8 text-[#B99A62] mx-auto mb-4"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <p className="text-xs uppercase tracking-[0.24em] text-[#642B35] font-semibold mb-2">
                    MAP PLACEHOLDER
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#211B1B] mb-3">
                    {name} — {fullLocation}
                  </h3>
                  <p className="text-sm text-[#77716C] max-w-lg mx-auto leading-relaxed">
                    Interactive Google Maps embed and exact directions link will
                    appear here once verified street address and coordinates are
                    configured in <code className="text-[#642B35]">restaurantInfo.js</code>.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
