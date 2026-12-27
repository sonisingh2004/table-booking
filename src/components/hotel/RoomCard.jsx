import { ArrowRight, Users } from 'lucide-react';
import TiltCard from '../TiltCard';

export default function RoomCard({ room, onSelect }) {
  const coverImage = room.images?.[0];

  return (
    <TiltCard maxTilt={4}>
      <article className="group h-full rounded-2xl bg-white/85 backdrop-blur-md border border-[#D7B77C]/35 hover:border-[#C66B4E]/60 flex flex-col overflow-hidden transition-all duration-500 hover:shadow-xl">
        {coverImage && (
          <div className="relative aspect-[16/10] overflow-hidden bg-[#241B1A]">
            <img
              src={coverImage.src}
              alt={coverImage.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#241B1A]/75 backdrop-blur-md border border-[#D7B77C]/35 text-[#D7B77C] text-[10px] uppercase tracking-[0.22em] font-medium">
              {room.category}
            </span>
          </div>
        )}

        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#241B1A] mb-2.5 group-hover:text-[#C66B4E] transition-colors">
              {room.name}
            </h3>

            <p className="text-sm text-[#77716C] leading-relaxed mb-5">
              {room.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#241B1A]/80 pb-5 border-b border-[#D7B77C]/25">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D7B77C]" aria-hidden="true" />
                Up to {room.maxGuests} Guests
              </span>
              {room.roomSize && <span>{room.roomSize}</span>}
              {room.pricePerNight !== null && (
                <span className="font-semibold text-[#C66B4E]">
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
              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#241B1A] text-[#F8F5EF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C66B4E] transition-colors cursor-pointer"
            >
              <span>Select Room</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D7B77C] transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
