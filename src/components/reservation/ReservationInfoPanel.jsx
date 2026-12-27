import { MapPin, Users, Info } from 'lucide-react';
import { RESERVATION_INFO_PANEL } from '../../data/reservationData';
import { RESTAURANT_INFO } from '../../data/restaurantInfo';

export default function ReservationInfoPanel() {
  return (
    <aside
      aria-label="Reservation Information"
      className="rounded-2xl bg-[#211914]/90 backdrop-blur-xl text-[#F4EDE2] p-7 sm:p-9 border border-[#C9A96B]/35 shadow-xl space-y-6"
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A96B] font-medium mb-2">
          {RESERVATION_INFO_PANEL.eyebrow}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-3">
          {RESERVATION_INFO_PANEL.heading}
        </h2>
        <div className="w-12 h-[1px] bg-[#C9A96B]" aria-hidden="true" />
      </div>

      <p className="text-sm text-[#F4EDE2]/85 leading-relaxed font-light">
        {RESERVATION_INFO_PANEL.welcome}
      </p>

      <p className="text-sm text-[#F4EDE2]/75 leading-relaxed font-light">
        {RESERVATION_INFO_PANEL.experienceNote}
      </p>

      <div className="pt-5 border-t border-[#C9A96B]/20 space-y-4 text-xs text-[#F4EDE2]/80">
        <div className="flex items-start gap-3">
          <MapPin
            className="w-4 h-4 text-[#C9A96B] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="uppercase tracking-[0.16em] text-[#C9A96B] font-medium mb-0.5">
              Location
            </p>
            <p>{RESTAURANT_INFO.fullLocation}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Users
            className="w-4 h-4 text-[#C9A96B] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="uppercase tracking-[0.16em] text-[#C9A96B] font-medium mb-0.5">
              Larger Gatherings
            </p>
            <p className="leading-relaxed">{RESERVATION_INFO_PANEL.groupNote}</p>
          </div>
        </div>

        <div className="flex items-start gap-3 pt-2 border-t border-[#C9A96B]/15">
          <Info
            className="w-4 h-4 text-[#C9A96B] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[#C9A96B]/90 italic leading-relaxed">
            {RESERVATION_INFO_PANEL.phaseNote}
          </p>
        </div>
      </div>
    </aside>
  );
}
