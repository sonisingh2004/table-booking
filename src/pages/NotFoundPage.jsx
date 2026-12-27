import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, UtensilsCrossed } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE2] text-[#211914]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl w-full text-center rounded-2xl bg-white/80 backdrop-blur-lg border border-[#C9A96B]/40 p-8 sm:p-14 shadow-lg"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#B96649] font-semibold mb-3">
            404 • PAGE NOT FOUND
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#211914] leading-[1.08] mb-5">
            This Page Could Not Be Found.
          </h1>
          <div className="w-16 h-[2px] bg-[#C9A96B] mx-auto mb-6" aria-hidden="true" />
          <p className="text-sm sm:text-base text-[#77716C] leading-relaxed mb-10 max-w-md mx-auto">
            The link you followed may have moved or no longer exists. Explore our
            dining experience, boutique rooms, or return to the homepage.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#211914] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B96649] transition-colors"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4 text-[#C9A96B] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/reservation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#211914] transition-colors"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reserve a Table</span>
            </Link>
            <Link
              to="/hotel-booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914]/30 text-xs uppercase tracking-[0.2em] font-semibold text-[#211914] hover:border-[#B96649] hover:text-[#B96649] transition-colors"
            >
              <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book a Room</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
