import { Minus, Plus, Users } from 'lucide-react';
import { HOTEL_LIMITS } from '../../data/hotelData';

export default function GuestSelector({ adults, childrenCount, onChange }) {
  const adjustAdults = (delta) => {
    const next = Math.min(
      HOTEL_LIMITS.maxAdults,
      Math.max(HOTEL_LIMITS.minAdults, adults + delta)
    );
    onChange('adults', next);
  };

  const adjustChildren = (delta) => {
    const next = Math.min(
      HOTEL_LIMITS.maxChildren,
      Math.max(HOTEL_LIMITS.minChildren, childrenCount + delta)
    );
    onChange('children', next);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {/* Adults */}
      <div>
        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2.5">
          <Users className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
          <span>Adults</span>
        </span>
        <div className="flex items-center justify-between bg-white border border-[#B99A62]/40 px-3 py-2">
          <button
            type="button"
            onClick={() => adjustAdults(-1)}
            disabled={adults <= HOTEL_LIMITS.minAdults}
            aria-label="Decrease adults"
            className="w-9 h-9 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-serif text-xl font-medium text-[#211B1B]">
            {adults} {adults === 1 ? 'Adult' : 'Adults'}
          </span>
          <button
            type="button"
            onClick={() => adjustAdults(1)}
            disabled={adults >= HOTEL_LIMITS.maxAdults}
            aria-label="Increase adults"
            className="w-9 h-9 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Children */}
      <div>
        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#642B35] font-semibold mb-2.5">
          <Users className="w-4 h-4 text-[#B99A62]" aria-hidden="true" />
          <span>Children</span>
        </span>
        <div className="flex items-center justify-between bg-white border border-[#B99A62]/40 px-3 py-2">
          <button
            type="button"
            onClick={() => adjustChildren(-1)}
            disabled={childrenCount <= HOTEL_LIMITS.minChildren}
            aria-label="Decrease children"
            className="w-9 h-9 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-serif text-xl font-medium text-[#211B1B]">
            {childrenCount} {childrenCount === 1 ? 'Child' : 'Children'}
          </span>
          <button
            type="button"
            onClick={() => adjustChildren(1)}
            disabled={childrenCount >= HOTEL_LIMITS.maxChildren}
            aria-label="Increase children"
            className="w-9 h-9 flex items-center justify-center border border-[#B99A62]/30 text-[#211B1B] hover:bg-[#F5F0E7] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
