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
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-3"
          >
            <Calendar className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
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
            className={`w-full px-4 py-3.5 bg-white border text-sm text-[#211B1B] transition-colors focus:outline-none ${
              errors.diningDate
                ? 'border-[#642B35] ring-1 ring-[#642B35]/30'
                : 'border-[#B99A62]/40 focus:border-[#642B35]'
            }`}
          />
          {data.diningDate && !errors.diningDate && (
            <p className="mt-2 text-xs text-[#642B35] font-medium">
              Selected: {formatDisplayDate(data.diningDate)}
            </p>
          )}
          {errors.diningDate && (
            <p
              id="diningDate-error"
              role="alert"
              className="mt-2 text-xs text-[#642B35] font-medium"
            >
              {errors.diningDate}
            </p>
          )}
        </div>

        {/* Guest Stepper */}
        <div>
          <span
            id="guest-count-label"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-3"
          >
            <Users className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
            <span>Number of Guests *</span>
          </span>

          <div
            role="group"
            aria-labelledby="guest-count-label"
            className="flex items-center justify-between bg-white border border-[#B99A62]/40 px-3 py-2"
          >
            <button
              type="button"
              onClick={() => adjustGuests(-1)}
              disabled={data.guestCount <= GUEST_LIMITS.min}
              aria-label="Decrease number of guests"
              className="w-10 h-10 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="text-center">
              <span className="font-serif text-2xl font-medium text-[#211B1B]">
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
              className="w-10 h-10 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {data.guestCount >= GUEST_LIMITS.max ? (
            <p className="mt-2 text-xs text-[#642B35] flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B99A62]" aria-hidden="true" />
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
            <p role="alert" className="mt-1 text-xs text-[#642B35] font-medium">
              {errors.guestCount}
            </p>
          )}
        </div>
      </div>

      {/* 3. Preferred Dining Time */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold">
            <Clock className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
            <span>Preferred Dining Time *</span>
          </span>
          <span className="text-[11px] text-[#77716C] italic">
            Illustrative demonstration slots (not live-confirmed)
          </span>
        </div>

        <div className="space-y-5 bg-white/75 border border-[#B99A62]/30 p-5 sm:p-6">
          {/* Lunch Slots */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#77716C] font-medium mb-3">
              Lunch Seating (Sample)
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
                        ? 'bg-[#642B35] text-white border-[#B99A62] shadow-sm'
                        : 'bg-white text-[#211B1B] border-[#B99A62]/35 hover:border-[#642B35] hover:text-[#642B35]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dinner Slots */}
          <div className="pt-4 border-t border-[#B99A62]/20">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#77716C] font-medium mb-3">
              Dinner Seating (Sample)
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
                        ? 'bg-[#642B35] text-white border-[#B99A62] shadow-sm'
                        : 'bg-white text-[#211B1B] border-[#B99A62]/35 hover:border-[#642B35] hover:text-[#642B35]'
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
          <p role="alert" className="mt-2 text-xs text-[#642B35] font-medium">
            {errors.preferredTime}
          </p>
        )}
      </div>

      {/* 4. Occasion (Optional) */}
      <div>
        <label
          htmlFor="occasion"
          className="block text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-3"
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
                    ? 'bg-[#211B1B] text-[#F5F0E7] border-[#211B1B]'
                    : 'bg-white text-[#211B1B]/80 border-[#B99A62]/35 hover:border-[#642B35]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Continue Action */}
      <div className="pt-4 border-t border-[#B99A62]/25 flex justify-end">
        <button
          type="submit"
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#211B1B] text-[#F5F0E7] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#642B35] transition-colors cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4 text-[#B99A62] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
