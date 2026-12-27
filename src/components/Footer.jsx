import { Link } from 'react-router-dom';
import { ArrowUp, MapPin } from 'lucide-react';
import { BRAND } from '../data/homeContent';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { phone, email, socialLinks, fullLocation } = RESTAURANT_INFO;

  return (
    <footer
      id="contact"
      className="bg-[#211914] text-[#F4EDE2] pt-20 pb-10 border-t border-[#C9A96B]/25"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-wide">
                {BRAND.name}
              </h2>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C9A96B] mt-1">
                Bhubaneswar, Odisha
              </p>
            </div>
            <p className="text-sm text-[#F4EDE2]/75 leading-relaxed max-w-sm font-light">
              A contemporary boutique stay and dining destination in
              Bhubaneswar, shaped around warm hospitality and memorable moments.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-[#F4EDE2]/75">
              <li>
                <Link to="/" className="hover:text-[#B96649] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B96649] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[#B96649] transition-colors">
                  Restaurant Menu
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#B96649] transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Bookings */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C9A96B] font-semibold">
              Reservations &amp; Stay
            </h3>
            <ul className="space-y-3 text-sm text-[#F4EDE2]/75">
              <li>
                <Link
                  to="/hotel-booking"
                  className="hover:text-[#B96649] transition-colors"
                >
                  Hotel Room Booking
                </Link>
              </li>
              <li>
                <Link
                  to="/reservation"
                  className="hover:text-[#B96649] transition-colors"
                >
                  Restaurant Table Reservation
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#B96649] transition-colors"
                >
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3 space-y-4">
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
              {phone && <p>{phone}</p>}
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
          </div>
        </div>

        {/* Champagne Divider & Bottom Bar */}
        <div className="pt-8 border-t border-[#C9A96B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4EDE2]/65">
          <p>
            &copy; {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[#F4EDE2]/75 hover:text-[#C9A96B] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B96649] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
