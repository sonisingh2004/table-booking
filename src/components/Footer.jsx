import { Link } from 'react-router-dom';
import { ArrowUp, MapPin } from 'lucide-react';
import { BRAND } from '../data/homeContent';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#181313] text-[#F5F0E7] pt-20 pb-10 border-t border-[#B99A62]/20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-wide">
                {BRAND.name}
              </h2>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#B99A62] mt-1">
                Bhubaneswar, Odisha
              </p>
            </div>
            <p className="text-sm text-[#F5F0E7]/70 leading-relaxed max-w-sm font-light">
              A contemporary dining destination in Bhubaneswar, bringing together
              thoughtful hospitality, warm ambience, and memorable culinary
              moments.
            </p>
          </div>

          {/* Column 2: Restaurant */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#B99A62] font-semibold">
              Restaurant
            </h3>
            <ul className="space-y-3 text-sm text-[#F5F0E7]/75">
              <li>
                <Link to="/" className="hover:text-[#B99A62] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B99A62] transition-colors">
                  About Restaurant
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[#B99A62] transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#B99A62] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/reservation"
                  className="hover:text-[#B99A62] transition-colors"
                >
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hotel & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#B99A62] font-semibold">
              Hotel &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F5F0E7]/75">
              <li>
                <Link
                  to="/hotel-booking"
                  className="hover:text-[#B99A62] transition-colors"
                >
                  Explore Rooms
                </Link>
              </li>
              <li>
                <Link
                  to="/hotel-booking"
                  className="hover:text-[#B99A62] transition-colors"
                >
                  Hotel Booking
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#B99A62] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Verified Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#B99A62] font-semibold">
              Visit Us
            </h3>
            <div className="space-y-3 text-sm text-[#F5F0E7]/75 font-light">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#B99A62] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{BRAND.location}</span>
              </p>
              <p className="text-xs text-[#77716C] italic pt-1">
                Telephone, email, opening hours, and social links will be added
                once verified restaurant details are provided.
              </p>
            </div>
          </div>
        </div>

        {/* Gold Divider & Bottom Bar */}
        <div className="pt-8 border-t border-[#B99A62]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77716C]">
          <p>
            &copy; {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[#F5F0E7]/70 hover:text-[#B99A62] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
