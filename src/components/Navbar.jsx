import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/homeContent';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isFloating = scrolled || location.pathname !== '/';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div
          className={`mx-auto transition-all duration-500 pointer-events-auto ${
            isFloating
              ? 'max-w-6xl mt-3 px-5 sm:px-7 py-3 mx-3 sm:mx-auto rounded-2xl bg-[#211B1B]/85 backdrop-blur-xl border border-[#B99A62]/25 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
              : 'max-w-7xl px-6 lg:px-10 py-5 bg-gradient-to-b from-[#211B1B]/75 via-[#211B1B]/30 to-transparent'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Brand Wordmark */}
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="group flex flex-col focus-visible:outline-none"
            >
              <span className="font-serif text-xl sm:text-2xl tracking-wide text-white font-semibold leading-none group-hover:text-[#F5F0E7] transition-colors">
                {BRAND.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mt-1 font-medium">
                Bhubaneswar
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-1 lg:gap-2"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-sm tracking-wide transition-colors rounded-full ${
                      isActive
                        ? 'text-white font-medium'
                        : 'text-[#F5F0E7]/80 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-white/10 border border-[#B99A62]/35 -z-10"
                        />
                      )}
                      {link.label}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Primary CTA */}
            <div className="hidden md:flex items-center">
              <Link
                to="/reservation"
                className="btn-gold-shimmer px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold text-[#211B1B] shadow-md hover:shadow-[0_0_20px_rgba(185,154,98,0.4)] hover:-translate-y-0.5 transition-all"
              >
                Reserve a Table
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full bg-white/10 text-[#F5F0E7] hover:text-[#B99A62] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#211B1B]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-10 px-8 md:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Links">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block font-serif text-3xl transition-colors border-b border-[#B99A62]/15 pb-3 ${
                        isActive
                          ? 'text-[#B99A62]'
                          : 'text-[#F5F0E7] hover:text-[#B99A62]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              className="space-y-3"
            >
              <Link
                to="/reservation"
                onClick={() => setMobileOpen(false)}
                className="btn-gold-shimmer block w-full text-center py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#211B1B]"
              >
                Reserve a Table
              </Link>
              <Link
                to="/hotel-booking"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium border border-[#B99A62]/50 text-[#F5F0E7] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
              >
                Book Hotel Stay
              </Link>
              <p className="text-center text-xs text-[#77716C] tracking-wider uppercase pt-1">
                {BRAND.location}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
