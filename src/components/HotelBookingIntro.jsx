import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getNextDayString, getTodayString } from '../utils/hotelDateUtils';

export default function HotelBookingIntro() {
  const navigate = useNavigate();
  const todayStr = getTodayString();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const minCheckOut = checkIn ? getNextDayString(checkIn) : getNextDayString(todayStr);

  const handleCheckInChange = (e) => {
    const val = e.target.value;
    setCheckIn(val);
    if (checkOut && val && checkOut <= val) {
      setCheckOut('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/hotel-booking', {
      state: { checkIn, checkOut, adults: guests, numberOfRooms: rooms },
    });
  };

  return (
    <section
      id="booking-intro"
      aria-label="Hotel Stay Quick Search"
      className="relative z-30 bg-gradient-to-b from-[#211914] via-[#211914] to-[#F4EDE2]/0 text-[#F4EDE2]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 lg:px-10 -mt-12 lg:-mt-16 pb-10 lg:pb-12"
      >
        <form
          onSubmit={handleSubmit}
          className="btn-border-shine relative overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-0 items-end border border-[#C9A96B]/45 bg-gradient-to-r from-[#211914]/85 via-[#2B201A]/80 to-[#211914]/85 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.22)]"
        >
          {/* Check-in */}
          <div className="lg:col-span-3 p-5 lg:border-r border-[#C9A96B]/20 hover:bg-white/[0.04] transition-colors duration-300">
            <label
              htmlFor="home-checkin"
              className="block text-[10px] uppercase tracking-[0.24em] text-[#C9A96B] font-medium mb-2"
            >
              01 / Check-in
            </label>
            <input
              id="home-checkin"
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={handleCheckInChange}
              className="w-full bg-transparent text-sm text-white border-b border-white/20 pb-1.5 focus:border-[#B96649] focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-3 p-5 lg:border-r border-[#C9A96B]/20 hover:bg-white/[0.04] transition-colors duration-300">
            <label
              htmlFor="home-checkout"
              className="block text-[10px] uppercase tracking-[0.24em] text-[#C9A96B] font-medium mb-2"
            >
              02 / Check-out
            </label>
            <input
              id="home-checkout"
              type="date"
              min={minCheckOut}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm text-white border-b border-white/20 pb-1.5 focus:border-[#B96649] focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Guests */}
          <div className="lg:col-span-2 p-5 lg:border-r border-[#C9A96B]/20 hover:bg-white/[0.04] transition-colors duration-300">
            <label
              htmlFor="home-guests"
              className="block text-[10px] uppercase tracking-[0.24em] text-[#C9A96B] font-medium mb-2"
            >
              03 / Guests
            </label>
            <select
              id="home-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-transparent text-sm text-white border-b border-white/20 pb-1.5 focus:border-[#B96649] focus:outline-none [&>option]:bg-[#211914]"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          {/* Rooms */}
          <div className="lg:col-span-2 p-5 lg:border-r border-[#C9A96B]/20 hover:bg-white/[0.04] transition-colors duration-300">
            <label
              htmlFor="home-rooms"
              className="block text-[10px] uppercase tracking-[0.24em] text-[#C9A96B] font-medium mb-2"
            >
              04 / Rooms
            </label>
            <select
              id="home-rooms"
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full bg-transparent text-sm text-white border-b border-white/20 pb-1.5 focus:border-[#B96649] focus:outline-none [&>option]:bg-[#211914]"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="lg:col-span-2 h-full">
            <button
              type="submit"
              className="group relative overflow-hidden w-full h-full min-h-[72px] flex items-center justify-center gap-2.5 bg-[#B96649] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C9A96B] hover:text-[#211914] transition-colors cursor-pointer px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-btn-shine"
              />
              <span className="relative">Explore Rooms</span>
              <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
