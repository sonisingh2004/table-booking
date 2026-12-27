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

  const isSolid = scrolled || location.pathname !== '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-[#211914]/92 backdrop-blur-md border-b border-[#C9A96B]/20 py-3.5 shadow-lg'
            : 'bg-gradient-to-b from-[#211914]/75 via-[#211914]/35 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex flex-col focus-visible:outline-none"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-wide text-white font-semibold leading-none">
              {BRAND.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C9A96B] mt-1 font-medium">
              Bhubaneswar
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative text-sm tracking-wide transition-colors py-1 ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-[#F4EDE2]/85 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[#B96649] origin-left transition-transform duration-300 ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center">
            <Link
              to="/reservation"
              className="btn-border-shine relative overflow-hidden inline-flex items-center px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-semibold bg-[#E2AE3B] text-[#211914] hover:bg-[#B96649] hover:text-white hover:-translate-y-0.5 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-btn-shine"
              />
              <span className="relative">Reserve a Table</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#F4EDE2] hover:text-[#C9A96B] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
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
            className="fixed inset-0 z-40 bg-[#211914] flex flex-col justify-between pt-28 pb-10 px-8 md:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile Links">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block font-serif text-3xl transition-colors border-b border-[#C9A96B]/15 pb-3 ${
                        isActive
                          ? 'text-[#C9A96B]'
                          : 'text-[#F4EDE2] hover:text-[#C9A96B]'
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
              transition={{ delay: 0.3, duration: 0.35 }}
              className="space-y-3"
            >
              <Link
                to="/reservation"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-4 text-xs uppercase tracking-[0.2em] font-semibold bg-[#C9A96B] text-[#211914] hover:bg-[#F4EDE2] transition-colors"
              >
                Reserve a Table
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
