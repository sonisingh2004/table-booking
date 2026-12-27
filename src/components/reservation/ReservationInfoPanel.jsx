import { MapPin, Users, Info } from 'lucide-react';
import { RESERVATION_INFO_PANEL } from '../../data/reservationData';
import { RESTAURANT_INFO } from '../../data/restaurantInfo';

export default function ReservationInfoPanel() {
  return (
    <aside
      aria-label="Reservation Information"
      className="rounded-2xl bg-[#241B1A]/90 backdrop-blur-xl text-[#F8F5EF] p-7 sm:p-9 border border-[#D7B77C]/35 shadow-xl space-y-6"
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#D7B77C] font-medium mb-2">
          {RESERVATION_INFO_PANEL.eyebrow}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-3">
          {RESERVATION_INFO_PANEL.heading}
        </h2>
        <div className="w-12 h-[1px] bg-[#D7B77C]" aria-hidden="true" />
      </div>

      <p className="text-sm text-[#F8F5EF]/85 leading-relaxed font-light">
        {RESERVATION_INFO_PANEL.welcome}
      </p>

      <p className="text-sm text-[#F8F5EF]/75 leading-relaxed font-light">
        {RESERVATION_INFO_PANEL.experienceNote}
      </p>

      <div className="pt-5 border-t border-[#D7B77C]/20 space-y-4 text-xs text-[#F8F5EF]/80">
        <div className="flex items-start gap-3">
          <MapPin
            className="w-4 h-4 text-[#D7B77C] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="uppercase tracking-[0.16em] text-[#D7B77C] font-medium mb-0.5">
              Location
            </p>
            <p>{RESTAURANT_INFO.fullLocation}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Users
            className="w-4 h-4 text-[#D7B77C] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="uppercase tracking-[0.16em] text-[#D7B77C] font-medium mb-0.5">
              Larger Gatherings
            </p>
            <p className="leading-relaxed">{RESERVATION_INFO_PANEL.groupNote}</p>
          </div>
        </div>

        <div className="flex items-start gap-3 pt-2 border-t border-[#D7B77C]/15">
          <Info
            className="w-4 h-4 text-[#D7B77C] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[#D7B77C]/90 italic leading-relaxed">
            {RESERVATION_INFO_PANEL.phaseNote}
          </p>
        </div>
      </div>
    </aside>
  );
}
