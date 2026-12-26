import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, Calendar, Users } from 'lucide-react';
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
      className="relative z-30 -mt-10 lg:-mt-14 px-5 sm:px-8 lg:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto bg-white border border-[#D7B77C]/45 shadow-[0_20px_60px_rgba(36,27,26,0.12)] p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#D7B77C]/25">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C66B4E] font-semibold">
              PLAN YOUR STAY
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
              Check Room Options at Shakti Heritage Inn
            </h2>
          </div>
          <p className="text-xs text-[#77716C] italic">
            Select dates &amp; party size to explore room concepts
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          {/* Check-in */}
          <div className="lg:col-span-3">
            <label
              htmlFor="home-checkin"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#241B1A] font-semibold mb-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C66B4E]" aria-hidden="true" />
              <span>Check-in</span>
            </label>
            <input
              id="home-checkin"
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={handleCheckInChange}
              className="w-full px-3.5 py-3 bg-[#F8F5EF]/60 border border-[#D7B77C]/50 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-3">
            <label
              htmlFor="home-checkout"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#241B1A] font-semibold mb-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C66B4E]" aria-hidden="true" />
              <span>Check-out</span>
            </label>
            <input
              id="home-checkout"
              type="date"
              min={minCheckOut}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-3.5 py-3 bg-[#F8F5EF]/60 border border-[#D7B77C]/50 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          {/* Guests */}
          <div className="lg:col-span-2">
            <label
              htmlFor="home-guests"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#241B1A] font-semibold mb-2"
            >
              <Users className="w-3.5 h-3.5 text-[#C66B4E]" aria-hidden="true" />
              <span>Guests</span>
            </label>
            <select
              id="home-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-3.5 py-3 bg-[#F8F5EF]/60 border border-[#D7B77C]/50 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:bg-white focus:outline-none transition-colors"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          {/* Rooms */}
          <div className="lg:col-span-2">
            <label
              htmlFor="home-rooms"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#241B1A] font-semibold mb-2"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#C66B4E]" aria-hidden="true" />
              <span>Rooms</span>
            </label>
            <select
              id="home-rooms"
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full px-3.5 py-3 bg-[#F8F5EF]/60 border border-[#D7B77C]/50 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:bg-white focus:outline-none transition-colors"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </div>

          {/* Explore Rooms CTA */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#241B1A] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C66B4E] transition-colors cursor-pointer"
            >
              <span>Explore Rooms</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D7B77C] group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
