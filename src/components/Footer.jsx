import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, MapPin } from 'lucide-react';
import ShinyText from './ShinyText';
import { RevealLine } from './RevealText';
import { BRAND } from '../data/homeContent';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

const CURRENT_YEAR = new Date().getFullYear();
const LUXURY_EASE = [0.16, 1, 0.3, 1];

export default function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, {
    once: true,
    amount: 0.15,
    margin: '0px 0px -40px 0px',
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { phone, email, socialLinks, fullLocation } = RESTAURANT_INFO;

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative overflow-hidden bg-[#211914] text-[#F4EDE2] pt-20 pb-10 border-t border-[#C9A96B]/30"
    >
      {/* Subtle Top Antique Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_25%_0%,rgba(201,169,107,0.12),transparent_60%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Column 1: Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0, ease: LUXURY_EASE }}
            className="lg:col-span-4 space-y-4"
          >
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide">
                <ShinyText text={BRAND.name} variant="ivory" speed={5} />
              </h2>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C9A96B] mt-1">
                Bhubaneswar, Odisha
              </p>
            </div>
            <p className="text-sm text-[#F4EDE2]/75 leading-relaxed max-w-sm font-light">
              A contemporary boutique stay and dining destination in
              Bhubaneswar, shaped around warm hospitality and memorable moments.
            </p>
          </motion.div>

          {/* Column 2: Explore */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            className="lg:col-span-2 space-y-4"
          >
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-[#F4EDE2]/75">
              <li>
                <Link
                  to="/"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Restaurant Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Gallery
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Bookings */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="lg:col-span-3 space-y-4"
          >
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
              Reservations &amp; Stay
            </h3>
            <ul className="space-y-3 text-sm text-[#F4EDE2]/75">
              <li>
                <Link
                  to="/hotel-booking"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Hotel Room Booking
                </Link>
              </li>
              <li>
                <Link
                  to="/reservation"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Restaurant Table Reservation
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block hover:text-[#C9A96B] hover:translate-x-1 transition-all duration-300"
                >
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
            className="lg:col-span-3 space-y-4"
          >
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
              Visit Us
            </h3>
            <div className="space-y-3 text-sm text-[#F4EDE2]/75 font-light">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#B96649] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{fullLocation}</span>
              </p>
              {phone && (
                <p>
                  <a
                    href={`tel:${phone}`}
                    className="hover:text-[#C9A96B] transition-colors"
                  >
                    {phone}
                  </a>
                </p>
              )}
              {email && <p>{email}</p>}
              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs uppercase tracking-wider text-[#C9A96B] hover:text-[#B96649]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
              {!phone && !email && (
                <p className="text-xs text-[#F4EDE2]/65 italic pt-1">
                  Telephone, email, and social links will be updated once
                  verified details are provided.
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Drawing Champagne Divider & Bottom Bar */}
        <RevealLine className="w-full h-[1px] bg-[#C9A96B]/25" delay={0.2} />
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4EDE2]/65">
          <p>
            &copy; {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-border-shine group relative overflow-hidden inline-flex items-center gap-2 px-4 py-2 border border-[#C9A96B]/35 bg-white/[0.04] backdrop-blur-sm uppercase tracking-[0.2em] text-[#F4EDE2]/85 hover:text-[#C9A96B] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span className="relative">Back to Top</span>
            <ArrowUp className="relative w-3.5 h-3.5 text-[#B96649] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
