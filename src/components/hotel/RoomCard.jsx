import { ArrowRight, Users } from 'lucide-react';

export default function RoomCard({ room, onSelect }) {
  const coverImage = room.images?.[0];

  return (
    <article className="group rounded-2xl bg-white border border-[#B99A62]/30 hover:border-[#B99A62]/65 flex flex-col overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1.5">
      {coverImage && (
        <div className="relative aspect-[16/10] overflow-hidden bg-[#211B1B]">
          <img
            src={coverImage.src}
            alt={coverImage.alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#211B1B]/80 backdrop-blur-md border border-[#B99A62]/30 text-[#B99A62] text-[10px] uppercase tracking-[0.22em] font-medium">
            {room.category}
          </span>
        </div>
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#211B1B] mb-2.5 group-hover:text-[#642B35] transition-colors">
            {room.name}
          </h3>

          <p className="text-sm text-[#77716C] leading-relaxed mb-5">
            {room.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#211B1B]/80 pb-5 border-b border-[#B99A62]/20">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#B99A62]" aria-hidden="true" />
              Up to {room.maxGuests} Guests (Sample)
            </span>
            {room.roomSize && <span>{room.roomSize}</span>}
            {room.pricePerNight !== null && (
              <span className="font-semibold text-[#642B35]">
                {room.pricePerNight} / night
              </span>
            )}
          </div>
        </div>

        <div className="pt-5 flex items-center justify-between gap-4">
          <span className="text-[11px] text-[#77716C] italic">
            Rates pending confirmation
          </span>
          <button
            type="button"
            onClick={() => onSelect(room.id)}
            className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#211B1B] text-[#F5F0E7] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#642B35] transition-colors cursor-pointer"
          >
            <span>Select Room</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
