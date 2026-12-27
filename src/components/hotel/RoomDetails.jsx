import { ArrowLeft, ArrowRight, BedDouble, Calendar, Info, Users } from 'lucide-react';
import RoomGallery from './RoomGallery';
import { calculateNights, formatStayDate } from '../../utils/hotelDateUtils';

export default function RoomDetails({
  room,
  bookingData,
  onBack,
  onContinue,
}) {
  const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);

  return (
    <div className="bg-white border border-[#C9A96B]/35 p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#C9A96B]/20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B96649] font-semibold mb-1">
            {room.category} • SAMPLE ACCOMMODATION
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#211914]">
            {room.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#B96649] hover:text-[#211914] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Rooms</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-7">
          <RoomGallery images={room.images} roomName={room.name} />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <p className="text-sm sm:text-base text-[#77716C] leading-relaxed">
              {room.fullDescription}
            </p>

            {/* Selected Stay Summary */}
            <div className="bg-[#F4EDE2]/80 border border-[#C9A96B]/25 p-5 space-y-3 text-sm">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96649] font-semibold">
                YOUR SELECTED STAY
              </p>
              <div className="flex items-center gap-2.5 text-[#211914]">
                <Calendar className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
                <span>
                  {formatStayDate(bookingData.checkIn)} —{' '}
                  {formatStayDate(bookingData.checkOut)} ({nights}{' '}
                  {nights === 1 ? 'Night' : 'Nights'})
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[#211914]">
                <Users className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
                <span>
                  {bookingData.adults}{' '}
                  {bookingData.adults === 1 ? 'Adult' : 'Adults'}
                  {bookingData.children > 0
                    ? `, ${bookingData.children} ${
                        bookingData.children === 1 ? 'Child' : 'Children'
                      }`
                    : ''}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[#211914]">
                <BedDouble className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
                <span>
                  {bookingData.numberOfRooms}{' '}
                  {bookingData.numberOfRooms === 1 ? 'Room' : 'Rooms'} •{' '}
                  {room.bedConfiguration}
                </span>
              </div>
            </div>

            {room.amenities && room.amenities.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#B96649] font-semibold mb-2">
                  Amenities
                </p>
                <ul className="grid grid-cols-2 gap-2 text-xs text-[#77716C]">
                  {room.amenities.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-start gap-2.5 text-xs text-[#77716C] italic">
              <Info
                className="w-4 h-4 text-[#C9A96B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                Verified room specifications, amenities, and nightly rates will
                be connected in a future phase.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B96649] text-white text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#211914] transition-colors cursor-pointer"
          >
            <span>Continue to Booking</span>
            <ArrowRight className="w-4 h-4 text-[#C9A96B] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
