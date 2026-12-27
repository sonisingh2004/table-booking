import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, CheckCircle2, Home, RotateCcw } from 'lucide-react';
import { BRAND } from '../../data/homeContent';
import { calculateNights, formatStayDate } from '../../utils/hotelDateUtils';
import { HOTEL_WHATSAPP_NUMBER } from '../../config/whatsapp';
import {
  buildWhatsAppUrl,
  formatHotelWhatsAppMessage,
  openWhatsAppUrl,
} from '../../utils/whatsapp';
import WhatsAppIcon from '../WhatsAppIcon';

export default function HotelBookingSuccess({
  data,
  room,
  onExploreRooms,
  onReset,
}) {
  const nights = calculateNights(data.checkIn, data.checkOut);

  const handleOpenWhatsApp = () => {
    const message = formatHotelWhatsAppMessage(data, room);
    const result = buildWhatsAppUrl(HOTEL_WHATSAPP_NUMBER, message);
    if (result.ok) {
      openWhatsAppUrl(result.url);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white border border-[#C9A96B]/40 p-8 sm:p-10 lg:p-12"
    >
      <div className="text-center max-w-lg mx-auto mb-10">
        <CheckCircle2
          className="w-12 h-12 text-[#C9A96B] mx-auto mb-5"
          strokeWidth={1.35}
          aria-hidden="true"
        />
        <p className="text-xs uppercase tracking-[0.26em] text-[#B96649] font-semibold mb-2">
          WHATSAPP ENQUIRY PREPARED
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#211914] font-medium mb-4">
          Your Stay Request Is Ready
        </h2>
        <div className="w-14 h-[1px] bg-[#C9A96B] mx-auto mb-5" aria-hidden="true" />
        <p className="text-sm sm:text-base text-[#77716C] leading-relaxed">
          Your booking details are ready. Continue to WhatsApp and press Send to
          deliver your request to our hotel team. Final room confirmation and
          applicable pricing will be shared manually by our team.
        </p>
      </div>

      <div className="bg-[#F4EDE2]/70 border border-[#C9A96B]/25 p-6 mb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96649] font-semibold mb-4">
          STAY REQUEST SUMMARY — {BRAND.name}
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
          <div>
            <dt className="text-xs text-[#77716C]">Selected Room</dt>
            <dd className="font-medium text-[#211914]">{room?.name}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#77716C]">Stay Dates</dt>
            <dd className="font-medium text-[#211914]">
              {formatStayDate(data.checkIn)} – {formatStayDate(data.checkOut)} (
              {nights} {nights === 1 ? 'Night' : 'Nights'})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#77716C]">Guests &amp; Rooms</dt>
            <dd className="font-medium text-[#211914]">
              {data.adults} {data.adults === 1 ? 'Adult' : 'Adults'}
              {data.children > 0
                ? `, ${data.children} ${data.children === 1 ? 'Child' : 'Children'}`
                : ''}{' '}
              • {data.numberOfRooms} {data.numberOfRooms === 1 ? 'Room' : 'Rooms'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#77716C]">Contact</dt>
            <dd className="font-medium text-[#211914] break-all">
              {data.email} • {data.mobile}
            </dd>
          </div>
          {data.specialRequests.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#77716C]">Special Requests</dt>
              <dd className="text-[#211914]">{data.specialRequests}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1F7A4C] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#175F3B] transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Continue to WhatsApp</span>
        </button>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#211914] text-[#F4EDE2] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B96649] transition-colors"
        >
          <Home className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
          <span>Return to Homepage</span>
        </Link>

        <button
          type="button"
          onClick={onExploreRooms}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211914]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211914] hover:border-[#B96649] hover:text-[#B96649] transition-colors cursor-pointer"
        >
          <BedDouble className="w-4 h-4" aria-hidden="true" />
          <span>Explore Rooms</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#C9A96B]/60 text-xs uppercase tracking-[0.2em] font-medium text-[#B96649] hover:bg-[#B96649] hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Start Another Booking</span>
        </button>
      </div>
    </motion.div>
  );
}
