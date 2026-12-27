import { useState } from 'react';
import { Search } from 'lucide-react';
import DateRangeSelector from './DateRangeSelector';
import { getTodayString } from '../../utils/hotelDateUtils';
import GuestSelector from './GuestSelector';
import RoomSelector from './RoomSelector';

export default function HotelSearchForm({ data, onChange, onSearch }) {
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field, value) => {
    onChange(field, value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const todayStr = getTodayString();

    if (!data.checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    } else if (data.checkIn < todayStr) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!data.checkOut) {
      nextErrors.checkOut = 'Please select a check-out date.';
    } else if (data.checkIn && data.checkOut <= data.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after check-in.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSearch();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white/80 backdrop-blur-lg border border-[#D7B77C]/40 p-6 sm:p-8 lg:p-10 shadow-lg space-y-8"
    >
      <div className="border-b border-[#D7B77C]/20 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C66B4E] font-semibold">
            STAY SEARCH
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
            Select Dates &amp; Guests
          </h2>
        </div>
        <p className="text-xs text-[#77716C] italic">
          Demonstration search — live room inventory connects in Phase 5+
        </p>
      </div>

      <DateRangeSelector
        checkIn={data.checkIn}
        checkOut={data.checkOut}
        onChange={handleFieldChange}
        errors={errors}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8">
          <GuestSelector
            adults={data.adults}
            childrenCount={data.children}
            onChange={handleFieldChange}
          />
        </div>
        <div className="lg:col-span-4">
          <RoomSelector
            numberOfRooms={data.numberOfRooms}
            onChange={handleFieldChange}
          />
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C66B4E] text-white text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#241B1A] hover:-translate-y-0.5 transition-all cursor-pointer shadow-md"
        >
          <Search className="w-4 h-4 text-[#D7B77C]" aria-hidden="true" />
          <span>Search Rooms</span>
        </button>
      </div>
    </form>
  );
}
