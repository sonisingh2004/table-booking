import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Info,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import {
  GUEST_LIMITS,
  OCCASION_OPTIONS,
  SAMPLE_TIME_SLOTS,
} from '../../data/reservationData';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getOffsetDateString(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getUpcomingSaturdayString() {
  const d = new Date();
  const dayOfWeek = d.getDay();
  const daysUntilSat = dayOfWeek === 6 ? 7 : (6 - dayOfWeek + 7) % 7;
  return getOffsetDateString(daysUntilSat);
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return '';
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function StepOneVisit({ data, onChange, onNext }) {
  const [errors, setErrors] = useState({});
  const todayStr = getTodayDateString();

  const validate = () => {
    const nextErrors = {};
    if (!data.diningDate) {
      nextErrors.diningDate = 'Please select a dining date.';
    } else if (data.diningDate < todayStr) {
      nextErrors.diningDate = 'Please select today or a future date.';
    }

    if (
      data.guestCount < GUEST_LIMITS.min ||
      data.guestCount > GUEST_LIMITS.max
    ) {
      nextErrors.guestCount = `Party size must be between ${GUEST_LIMITS.min} and ${GUEST_LIMITS.max} guests.`;
    }

    if (!data.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred dining time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  const handleDateChange = (e) => {
    const value = e.target.value;
    onChange('diningDate', value);
    if (errors.diningDate) {
      setErrors((prev) => ({ ...prev, diningDate: undefined }));
    }
  };

  const adjustGuests = (delta) => {
    const next = Math.min(
      GUEST_LIMITS.max,
      Math.max(GUEST_LIMITS.min, data.guestCount + delta)
    );
    onChange('guestCount', next);
    if (errors.guestCount) {
      setErrors((prev) => ({ ...prev, guestCount: undefined }));
    }
  };

  const selectTime = (slot) => {
    onChange('preferredTime', slot);
    if (errors.preferredTime) {
      setErrors((prev) => ({ ...prev, preferredTime: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      {/* 1. Reservation Date & 2. Number of Guests */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Date Picker */}
        <div>
          <label
            htmlFor="diningDate"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-3"
          >
            <Calendar className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
            <span>Dining Date *</span>
          </label>
          <input
            id="diningDate"
            name="diningDate"
            type="date"
            min={todayStr}
            value={data.diningDate}
            onChange={handleDateChange}
            aria-invalid={Boolean(errors.diningDate)}
            aria-describedby={errors.diningDate ? 'diningDate-error' : undefined}
            className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211914] transition-colors focus:outline-none ${
              errors.diningDate
                ? 'border-[#B96649] ring-1 ring-[#B96649]/30'
                : 'border-[#C9A96B]/40 focus:border-[#B96649]'
            }`}
          />
          {data.diningDate && !errors.diningDate && (
            <p className="mt-2 text-xs text-[#B96649] font-medium">
              Selected: {formatDisplayDate(data.diningDate)}
            </p>
          )}
          {errors.diningDate && (
            <p
              id="diningDate-error"
              role="alert"
              className="mt-2 text-xs text-[#B96649] font-medium"
            >
              {errors.diningDate}
            </p>
          )}
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[
              { label: 'Today', value: todayStr },
              { label: 'Tomorrow', value: getOffsetDateString(1) },
              { label: 'This Saturday', value: getUpcomingSaturdayString() },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  onChange('diningDate', preset.value);
                  if (errors.diningDate) {
                    setErrors((prev) => ({ ...prev, diningDate: undefined }));
                  }
                }}
                className={`px-3 py-1 text-[11px] border transition-colors cursor-pointer ${
                  data.diningDate === preset.value
                    ? 'bg-[#211914] text-white border-[#211914]'
                    : 'bg-white/80 text-[#77716C] border-[#C9A96B]/35 hover:border-[#B96649] hover:text-[#211914]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Guest Stepper */}
        <div>
          <span
            id="guest-count-label"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-3"
          >
            <Users className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
            <span>Number of Guests *</span>
          </span>

          <div
            role="group"
            aria-labelledby="guest-count-label"
            className="flex items-center justify-between bg-white border border-[#C9A96B]/40 px-3 py-2"
          >
            <button
              type="button"
              onClick={() => adjustGuests(-1)}
              disabled={data.guestCount <= GUEST_LIMITS.min}
              aria-label="Decrease number of guests"
              className="w-10 h-10 flex items-center justify-center border border-[#C9A96B]/30 text-[#211914] hover:bg-[#F4EDE2] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="text-center">
              <span className="font-serif text-2xl font-medium text-[#211914]">
                {data.guestCount}
              </span>
              <span className="text-xs text-[#77716C] ml-1.5">
                {data.guestCount === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => adjustGuests(1)}
              disabled={data.guestCount >= GUEST_LIMITS.max}
              aria-label="Increase number of guests"
              className="w-10 h-10 flex items-center justify-center border border-[#C9A96B]/30 text-[#211914] hover:bg-[#F4EDE2] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {data.guestCount >= GUEST_LIMITS.max ? (
            <p className="mt-2 text-xs text-[#B96649] flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#C9A96B]" aria-hidden="true" />
              <span>
                Maximum online request is 12 guests. Larger groups require
                direct restaurant confirmation.
              </span>
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#77716C]">
              Select between {GUEST_LIMITS.min} and {GUEST_LIMITS.max} guests.
            </p>
          )}
          {errors.guestCount && (
            <p role="alert" className="mt-1 text-xs text-[#B96649] font-medium">
              {errors.guestCount}
            </p>
          )}
        </div>
      </div>

      {/* 3. Preferred Dining Time */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold">
            <Clock className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
            <span>Preferred Dining Time *</span>
          </span>
          <span className="text-[11px] text-[#77716C] italic">
            Illustrative demonstration slots (not live-confirmed)
          </span>
        </div>

        <div className="space-y-5 bg-white/75 border border-[#C9A96B]/30 p-5 sm:p-6">
          {/* Lunch Slots */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#77716C] font-medium mb-3">
              Lunch Seating
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {SAMPLE_TIME_SLOTS.lunch.map((slot) => {
                const isSelected = data.preferredTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectTime(slot)}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#B96649] text-white border-[#C9A96B] shadow-sm'
                        : 'bg-white text-[#211914] border-[#C9A96B]/35 hover:border-[#B96649] hover:text-[#B96649]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dinner Slots */}
          <div className="pt-4 border-t border-[#C9A96B]/20">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#77716C] font-medium mb-3">
              Dinner Seating
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {SAMPLE_TIME_SLOTS.dinner.map((slot) => {
                const isSelected = data.preferredTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectTime(slot)}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#B96649] text-white border-[#C9A96B] shadow-sm'
                        : 'bg-white text-[#211914] border-[#C9A96B]/35 hover:border-[#B96649] hover:text-[#B96649]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {errors.preferredTime && (
          <p role="alert" className="mt-2 text-xs text-[#B96649] font-medium">
            {errors.preferredTime}
          </p>
        )}
      </div>

      {/* 4. Occasion (Optional) */}
      <div>
        <label
          htmlFor="occasion"
          className="block text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-3"
        >
          Occasion <span className="text-[#77716C] font-normal">(Optional)</span>
        </label>
        <div className="flex flex-wrap gap-2.5">
          {OCCASION_OPTIONS.map((opt) => {
            const isSelected = data.occasion === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange('occasion', opt)}
                className={`px-4 py-2 text-xs tracking-wide border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#211914] text-[#F4EDE2] border-[#211914]'
                    : 'bg-white text-[#211914]/80 border-[#C9A96B]/35 hover:border-[#B96649]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Continue Action */}
      <div className="pt-4 border-t border-[#C9A96B]/25 flex justify-end">
        <button
          type="submit"
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#211914] text-[#F4EDE2] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#B96649] transition-colors cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4 text-[#C9A96B] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
