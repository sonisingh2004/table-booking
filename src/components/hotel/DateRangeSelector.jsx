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

  const handleQuickStay = (checkInOffset, nightsCount) => {
    const base = new Date();
    base.setDate(base.getDate() + checkInOffset);
    const ci = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`;
    const out = new Date(base);
    out.setDate(out.getDate() + nightsCount);
    const co = `${out.getFullYear()}-${String(out.getMonth() + 1).padStart(2, '0')}-${String(out.getDate()).padStart(2, '0')}`;
    onChange('checkIn', ci);
    onChange('checkOut', co);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label
          htmlFor="checkIn"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-2.5"
        >
          <Calendar className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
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
          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211914] focus:outline-none transition-colors ${
            errors.checkIn
              ? 'border-[#B96649] ring-1 ring-[#B96649]/30'
              : 'border-[#C9A96B]/40 focus:border-[#B96649]'
          }`}
        />
        {checkIn && !errors.checkIn && (
          <p className="mt-1.5 text-xs text-[#B96649]">
            Check-in: {formatStayDate(checkIn)}
          </p>
        )}
        {errors.checkIn && (
          <p role="alert" className="mt-1.5 text-xs text-[#B96649] font-medium">
            {errors.checkIn}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="checkOut"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-2.5"
        >
          <Calendar className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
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
          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211914] focus:outline-none transition-colors ${
            errors.checkOut
              ? 'border-[#B96649] ring-1 ring-[#B96649]/30'
              : 'border-[#C9A96B]/40 focus:border-[#B96649]'
          }`}
        />
        {checkOut && nights > 0 && !errors.checkOut && (
          <p className="mt-1.5 text-xs text-[#B96649]">
            {formatStayDate(checkOut)} ({nights} {nights === 1 ? 'Night' : 'Nights'})
          </p>
        )}
        {errors.checkOut && (
          <p role="alert" className="mt-1.5 text-xs text-[#B96649] font-medium">
            {errors.checkOut}
          </p>
        )}
      </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#77716C] mr-1">
          Quick Select:
        </span>
        {[
          { label: 'Tonight (1 Night)', offset: 0, nightsCount: 1 },
          { label: 'Tomorrow (1 Night)', offset: 1, nightsCount: 1 },
          { label: '2-Night Stay', offset: 1, nightsCount: 2 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => handleQuickStay(preset.offset, preset.nightsCount)}
            className="px-3 py-1 text-[11px] bg-[#F4EDE2]/70 border border-[#C9A96B]/40 text-[#211914]/80 hover:border-[#B96649] hover:text-[#B96649] transition-colors cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
