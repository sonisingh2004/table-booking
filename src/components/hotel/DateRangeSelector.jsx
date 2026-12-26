import { Calendar } from 'lucide-react';
import {
  calculateNights,
  formatStayDate,
  getNextDayString,
  getTodayString,
} from '../../utils/hotelDateUtils';

export default function DateRangeSelector({
  checkIn,
  checkOut,
  onChange,
  errors,
}) {
  const todayStr = getTodayString();
  const minCheckOut = checkIn ? getNextDayString(checkIn) : getNextDayString(todayStr);
  const nights = calculateNights(checkIn, checkOut);

  const handleCheckInChange = (e) => {
    const val = e.target.value;
    onChange('checkIn', val);
    if (checkOut && val && checkOut <= val) {
      onChange('checkOut', '');
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label
          htmlFor="checkIn"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2.5"
        >
          <Calendar className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
          <span>Check-in Date *</span>
        </label>
        <input
          id="checkIn"
          name="checkIn"
          type="date"
          min={todayStr}
          value={checkIn}
          onChange={handleCheckInChange}
          aria-invalid={Boolean(errors.checkIn)}
          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211B1B] focus:outline-none transition-colors ${
            errors.checkIn
              ? 'border-[#642B35] ring-1 ring-[#642B35]/30'
              : 'border-[#B99A62]/40 focus:border-[#642B35]'
          }`}
        />
        {checkIn && !errors.checkIn && (
          <p className="mt-1.5 text-xs text-[#642B35]">
            Check-in: {formatStayDate(checkIn)}
          </p>
        )}
        {errors.checkIn && (
          <p role="alert" className="mt-1.5 text-xs text-[#642B35] font-medium">
            {errors.checkIn}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="checkOut"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2.5"
        >
          <Calendar className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
          <span>Check-out Date *</span>
        </label>
        <input
          id="checkOut"
          name="checkOut"
          type="date"
          min={minCheckOut}
          value={checkOut}
          onChange={(e) => onChange('checkOut', e.target.value)}
          aria-invalid={Boolean(errors.checkOut)}
          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211B1B] focus:outline-none transition-colors ${
            errors.checkOut
              ? 'border-[#642B35] ring-1 ring-[#642B35]/30'
              : 'border-[#B99A62]/40 focus:border-[#642B35]'
          }`}
        />
        {checkOut && nights > 0 && !errors.checkOut && (
          <p className="mt-1.5 text-xs text-[#642B35]">
            {formatStayDate(checkOut)} ({nights} {nights === 1 ? 'Night' : 'Nights'})
          </p>
        )}
        {errors.checkOut && (
          <p role="alert" className="mt-1.5 text-xs text-[#642B35] font-medium">
            {errors.checkOut}
          </p>
        )}
      </div>
    </div>
  );
}
