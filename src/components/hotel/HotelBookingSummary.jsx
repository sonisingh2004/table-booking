import { useState } from 'react';
import { AlertCircle, ArrowLeft, Edit3, Info } from 'lucide-react';
import { BRAND } from '../../data/homeContent';
import { calculateNights, formatStayDate } from '../../utils/hotelDateUtils';
import { HOTEL_WHATSAPP_NUMBER } from '../../config/whatsapp';
import {
  buildWhatsAppUrl,
  formatHotelWhatsAppMessage,
  openWhatsAppUrl,
} from '../../utils/whatsapp';
import WhatsAppIcon from '../WhatsAppIcon';

export default function HotelBookingSummary({
  data,
  room,
  onEditStay,
  onEditRoom,
  onEditGuest,
  onBack,
  onSubmitDemo,
}) {
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [configError, setConfigError] = useState('');
  const nights = calculateNights(data.checkIn, data.checkOut);
  const coverImage = room?.images?.[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfigError('');

    if (!confirmed) {
      setError('Please confirm that the booking details provided above are correct.');
      return;
    }
    setError('');

    const message = formatHotelWhatsAppMessage(data, room);
    const result = buildWhatsAppUrl(HOTEL_WHATSAPP_NUMBER, message);

    if (!result.ok) {
      setConfigError(
        'Hotel WhatsApp booking is not configured yet. Please check back soon or contact the hotel directly. Your entered booking details have been preserved.'
      );
      return;
    }

    openWhatsAppUrl(result.url);
    onSubmitDemo();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Hotel & Room Details */}
      <div className="bg-white border border-[#B99A62]/30 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#B99A62]/20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#642B35] font-semibold">
              HOTEL &amp; ROOM DETAILS
            </p>
            <h3 className="font-serif text-2xl text-[#211B1B] mt-0.5">
              {BRAND.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onEditRoom}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#642B35] hover:text-[#211B1B] cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Change Room</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {coverImage && (
            <img
              src={coverImage.src}
              alt={coverImage.alt}
              className="w-full sm:w-40 aspect-[16/10] object-cover border border-[#B99A62]/25 shrink-0"
            />
          )}
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B99A62] font-semibold">
              {room.category}
            </span>
            <h4 className="font-serif text-2xl text-[#211B1B] font-medium mb-2">
              {room.name}
            </h4>
            <p className="text-sm text-[#77716C] leading-relaxed">
              {room.shortDescription}
            </p>
          </div>
        </div>
      </div>

      {/* Stay Details */}
      <div className="bg-white border border-[#B99A62]/30 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#B99A62]/20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#642B35] font-semibold">
            STAY DETAILS
          </p>
          <button
            type="button"
            onClick={onEditStay}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#642B35] hover:text-[#211B1B] cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-6 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Check-in
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {formatStayDate(data.checkIn)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Check-out
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {formatStayDate(data.checkOut)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Total Nights
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {nights} {nights === 1 ? 'Night' : 'Nights'}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Rooms
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {data.numberOfRooms} {data.numberOfRooms === 1 ? 'Room' : 'Rooms'}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Adults
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.adults}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Children
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.children}</dd>
          </div>
        </dl>
      </div>

      {/* Guest Details */}
      <div className="bg-white border border-[#B99A62]/30 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#B99A62]/20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#642B35] font-semibold">
            GUEST DETAILS
          </p>
          <button
            type="button"
            onClick={onEditGuest}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#642B35] hover:text-[#211B1B] cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Guest Name
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.guestName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Email
            </dt>
            <dd className="font-medium text-[#211B1B] break-all">{data.email}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Mobile
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.mobile}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Country
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.country}</dd>
          </div>
          {data.specialRequests.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
                Special Requests
              </dt>
              <dd className="text-[#211B1B] leading-relaxed">
                {data.specialRequests}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* WhatsApp Request Notice */}
      <div className="bg-[#211B1B] text-[#F5F0E7] border border-[#B99A62]/30 p-6 sm:p-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B99A62] font-semibold mb-2">
          WHATSAPP BOOKING ENQUIRY
        </p>
        <p className="text-sm text-[#F5F0E7]/85 leading-relaxed font-light">
          Your booking details are ready. Continuing will open WhatsApp with a
          pre-filled enquiry for our hotel team—simply press Send in WhatsApp.
          Room availability and applicable pricing will be confirmed directly by
          our team.
        </p>
      </div>

      {/* Confirmation Checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => {
              setConfirmed(e.target.checked);
              if (e.target.checked) setError('');
            }}
            className="mt-1 h-4 w-4 accent-[#642B35] cursor-pointer"
          />
          <span className="text-sm text-[#211B1B]">
            I confirm that the booking details provided above are correct.
          </span>
        </label>
        {error && (
          <p role="alert" className="mt-2 text-xs text-[#642B35] font-medium">
            {error}
          </p>
        )}
      </div>

      {configError && (
        <div
          role="alert"
          className="bg-[#642B35]/10 border border-[#642B35]/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#642B35]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{configError}</p>
        </div>
      )}

      <div className="bg-[#211B1B]/5 border border-[#B99A62]/30 p-4 flex items-start gap-3 text-xs text-[#77716C]">
        <Info className="w-4 h-4 text-[#B99A62] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Your stay is not confirmed until our hotel team replies to your
          WhatsApp enquiry.
        </p>
      </div>

      <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211B1B]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211B1B] hover:border-[#642B35] hover:text-[#642B35] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1F7A4C] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#175F3B] transition-colors cursor-pointer shadow-sm"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Continue to WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
