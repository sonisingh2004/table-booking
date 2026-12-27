import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Edit3, UtensilsCrossed } from 'lucide-react';
import { formatStayDate, calculateNights } from '../utils/hotelDateUtils';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import HotelSearchForm from '../components/hotel/HotelSearchForm';
import RoomCard from '../components/hotel/RoomCard';
import RoomDetails from '../components/hotel/RoomDetails';
import GuestInformationForm from '../components/hotel/GuestInformationForm';
import HotelBookingSummary from '../components/hotel/HotelBookingSummary';
import HotelBookingSuccess from '../components/hotel/HotelBookingSuccess';
import {
  HOTEL_HERO,
  INITIAL_HOTEL_BOOKING,
  ROOM_CATEGORIES,
  SAMPLE_ROOMS,
} from '../data/hotelData';

const FLOW_STEPS = [
  { key: 'search', label: '1. Search & Rooms' },
  { key: 'details', label: '2. Room Details' },
  { key: 'guest', label: '3. Guest Info' },
  { key: 'review', label: '4. Review' },
];

export default function HotelBookingPage() {
  const location = useLocation();
  const prefill = location.state || {};
  const [bookingData, setBookingData] = useState(() => ({
    ...INITIAL_HOTEL_BOOKING,
    ...(prefill.checkIn ? { checkIn: prefill.checkIn } : {}),
    ...(prefill.checkOut ? { checkOut: prefill.checkOut } : {}),
    ...(prefill.adults ? { adults: prefill.adults } : {}),
    ...(prefill.numberOfRooms ? { numberOfRooms: prefill.numberOfRooms } : {}),
  }));
  const hasPrefilledDates = Boolean(prefill.checkIn && prefill.checkOut);
  const [hasSearched, setHasSearched] = useState(hasPrefilledDates);
  const [showSearchForm, setShowSearchForm] = useState(!hasPrefilledDates);
  const [activeCategory, setActiveCategory] = useState('All');
  const [view, setView] = useState('search'); // 'search' | 'details' | 'guest' | 'review' | 'success'
  const contentRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (hasPrefilledDates) {
      const timer = setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [hasPrefilledDates]);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFieldChange = (field, value) => {
    setBookingData((prev) => ({ ...prev, [field]: value }));
  };

  const selectedRoom = useMemo(
    () => SAMPLE_ROOMS.find((r) => r.id === bookingData.selectedRoomId) || null,
    [bookingData.selectedRoomId]
  );

  const filteredRooms = useMemo(() => {
    if (activeCategory === 'All') return SAMPLE_ROOMS;
    return SAMPLE_ROOMS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const handleSearch = () => {
    setHasSearched(true);
    setShowSearchForm(false);
    setView('search');
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSelectRoom = (roomId) => {
    handleFieldChange('selectedRoomId', roomId);
    setView('details');
    scrollToContent();
  };

  const handleReset = () => {
    setBookingData(INITIAL_HOTEL_BOOKING);
    setHasSearched(false);
    setShowSearchForm(true);
    setActiveCategory('All');
    setView('search');
    scrollToContent();
  };

  const currentStepIndex = FLOW_STEPS.findIndex((s) => s.key === view);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE2] text-[#211914]">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow={HOTEL_HERO.eyebrow}
          heading={HOTEL_HERO.heading}
          description={HOTEL_HERO.description}
          image={HOTEL_HERO.image}
          imageAlt={HOTEL_HERO.imageAlt}
        />

        {/* Clear Separation Banner: Switch between Hotel Stay & Restaurant Dining */}
        <div className="bg-[#211914] text-[#F4EDE2] border-y border-[#C9A96B]/25">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="uppercase tracking-[0.2em] text-[#C9A96B] font-medium">
              Shakti Heritage Inn • Room Enquiry
            </span>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 text-[#F4EDE2]/85 hover:text-[#B96649] transition-colors"
            >
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#C9A96B]" aria-hidden="true" />
              <span>Looking for Restaurant Table Reservations? Switch to Dining →</span>
            </Link>
          </div>
        </div>

        <section ref={contentRef} className="py-14 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
            {/* Step Progress Indicator */}
            {view !== 'success' && (
              <nav aria-label="Hotel Booking Progress">
                <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
                  {FLOW_STEPS.map((s, idx) => {
                    const isActive = s.key === view;
                    const isCompleted = currentStepIndex > idx;
                    return (
                      <li
                        key={s.key}
                        aria-current={isActive ? 'step' : undefined}
                        className="flex flex-col"
                      >
                        <div className="h-[2px] w-full bg-[#C9A96B]/25 mb-2.5">
                          <div
                            className={`h-full transition-all duration-300 ${
                              isActive
                                ? 'w-full bg-[#B96649]'
                                : isCompleted
                                  ? 'w-full bg-[#C9A96B]'
                                  : 'w-0'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-xs tracking-wide ${
                            isActive
                              ? 'text-[#211914] font-semibold'
                              : isCompleted
                                ? 'text-[#B96649] font-medium'
                                : 'text-[#77716C]'
                          }`}
                        >
                          {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            <AnimatePresence mode="wait">
              {view === 'search' && (
                <motion.div
                  key="search-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-14"
                >
                  {hasSearched && !showSearchForm ? (
                    <div className="rounded-2xl bg-white border border-[#C9A96B]/35 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#211914]">
                        <span className="inline-flex items-center gap-2 font-medium">
                          <Calendar className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
                          {formatStayDate(bookingData.checkIn)} –{' '}
                          {formatStayDate(bookingData.checkOut)} (
                          {calculateNights(bookingData.checkIn, bookingData.checkOut)}{' '}
                          {calculateNights(bookingData.checkIn, bookingData.checkOut) === 1
                            ? 'Night'
                            : 'Nights'}
                          )
                        </span>
                        <span className="text-[#77716C]">
                          {bookingData.adults}{' '}
                          {bookingData.adults === 1 ? 'Adult' : 'Adults'}
                          {bookingData.children > 0
                            ? `, ${bookingData.children} ${
                                bookingData.children === 1 ? 'Child' : 'Children'
                              }`
                            : ''}{' '}
                          &bull; {bookingData.numberOfRooms}{' '}
                          {bookingData.numberOfRooms === 1 ? 'Room' : 'Rooms'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowSearchForm(true)}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#B96649] hover:text-[#211914] cursor-pointer self-start sm:self-auto"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Modify Search</span>
                      </button>
                    </div>
                  ) : (
                    <HotelSearchForm
                      data={bookingData}
                      onChange={handleFieldChange}
                      onSearch={handleSearch}
                    />
                  )}

                  {/* Room Results Section */}
                  {hasSearched && (
                    <div ref={resultsRef} className="space-y-8 scroll-mt-24">
                      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#C9A96B]/25">
                        <div>
                          <p className="text-xs uppercase tracking-[0.26em] text-[#B96649] font-semibold mb-2">
                            AVAILABLE OPTIONS
                          </p>
                          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#211914]">
                            Select Your Room
                          </h2>
                        </div>

                        {/* Category Filter */}
                        <div className="relative z-0 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                          {ROOM_CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`relative z-10 shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                                  isActive
                                    ? 'text-[#F4EDE2]'
                                    : 'text-[#211914]/80 hover:text-[#B96649]'
                                }`}
                              >
                                {isActive && (
                                  <motion.span
                                    layoutId="hotel-room-category-pill"
                                    transition={{
                                      type: 'spring',
                                      stiffness: 380,
                                      damping: 30,
                                    }}
                                    className="absolute inset-0 rounded-full bg-[#211914] -z-10"
                                  />
                                )}
                                {cat}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredRooms.map((room, idx) => (
                          <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                              duration: 0.85,
                              delay: (idx % 3) * 0.12,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <RoomCard
                              room={room}
                              onSelect={handleSelectRoom}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {view === 'details' && selectedRoom && (
                <motion.div
                  key="details-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <RoomDetails
                    room={selectedRoom}
                    bookingData={bookingData}
                    onBack={() => {
                      setView('search');
                      scrollToContent();
                    }}
                    onContinue={() => {
                      setView('guest');
                      scrollToContent();
                    }}
                  />
                </motion.div>
              )}

              {view === 'guest' && (
                <motion.div
                  key="guest-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  <GuestInformationForm
                    data={bookingData}
                    onChange={handleFieldChange}
                    onBack={() => {
                      setView('details');
                      scrollToContent();
                    }}
                    onNext={() => {
                      setView('review');
                      scrollToContent();
                    }}
                  />
                </motion.div>
              )}

              {view === 'review' && selectedRoom && (
                <motion.div
                  key="review-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  <HotelBookingSummary
                    data={bookingData}
                    room={selectedRoom}
                    onEditStay={() => {
                      setView('search');
                      scrollToContent();
                    }}
                    onEditRoom={() => {
                      setView('search');
                      scrollToContent();
                    }}
                    onEditGuest={() => {
                      setView('guest');
                      scrollToContent();
                    }}
                    onBack={() => {
                      setView('guest');
                      scrollToContent();
                    }}
                    onSubmitDemo={() => {
                      setView('success');
                      scrollToContent();
                    }}
                  />
                </motion.div>
              )}

              {view === 'success' && selectedRoom && (
                <motion.div
                  key="success-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-3xl mx-auto"
                >
                  <HotelBookingSuccess
                    data={bookingData}
                    room={selectedRoom}
                    onExploreRooms={() => {
                      setView('search');
                      setHasSearched(true);
                      scrollToContent();
                    }}
                    onReset={handleReset}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
