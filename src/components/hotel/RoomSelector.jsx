import { BedDouble, Minus, Plus } from 'lucide-react';
import { HOTEL_LIMITS } from '../../data/hotelData';

export default function RoomSelector({ numberOfRooms, onChange }) {
  const adjustRooms = (delta) => {
    const next = Math.min(
      HOTEL_LIMITS.maxRooms,
      Math.max(HOTEL_LIMITS.minRooms, numberOfRooms + delta)
    );
    onChange('numberOfRooms', next);
  };

  return (
    <div>
      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B96649] font-semibold mb-2.5">
        <BedDouble className="w-4 h-4 text-[#C9A96B]" aria-hidden="true" />
        <span>Number of Rooms</span>
      </span>
      <div className="flex items-center justify-between bg-white border border-[#C9A96B]/40 px-3 py-2">
        <button
          type="button"
          onClick={() => adjustRooms(-1)}
          disabled={numberOfRooms <= HOTEL_LIMITS.minRooms}
          aria-label="Decrease number of rooms"
          className="w-9 h-9 flex items-center justify-center border border-[#C9A96B]/30 text-[#211914] hover:bg-[#F4EDE2] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="font-serif text-xl font-medium text-[#211914]">
          {numberOfRooms} {numberOfRooms === 1 ? 'Room' : 'Rooms'}
        </span>
        <button
          type="button"
          onClick={() => adjustRooms(1)}
          disabled={numberOfRooms >= HOTEL_LIMITS.maxRooms}
          aria-label="Increase number of rooms"
          className="w-9 h-9 flex items-center justify-center border border-[#C9A96B]/30 text-[#211914] hover:bg-[#F4EDE2] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
