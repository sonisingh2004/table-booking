import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { RESERVATION_STEPS } from '../../data/reservationData';

export default function ReservationProgress({ currentStep, isSubmitted }) {
  return (
    <nav aria-label="Reservation Progress" className="mb-10">
      <ol className="grid grid-cols-3 gap-3 sm:gap-6">
        {RESERVATION_STEPS.map((step) => {
          const isCompleted = isSubmitted || currentStep > step.id;
          const isActive = !isSubmitted && currentStep === step.id;

          return (
            <li
              key={step.id}
              aria-current={isActive ? 'step' : undefined}
              className="relative flex flex-col"
            >
              {/* Top Indicator Bar */}
              <div className="h-[2px] w-full bg-[#D7B77C]/25 mb-3 overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{
                    width: isCompleted || isActive ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full ${
                    isActive ? 'bg-[#C66B4E]' : 'bg-[#D7B77C]'
                  }`}
                />
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  className={`w-6 h-6 shrink-0 flex items-center justify-center text-xs font-medium border transition-colors duration-300 ${
                    isCompleted
                      ? 'bg-[#D7B77C] border-[#D7B77C] text-[#241B1A]'
                      : isActive
                        ? 'bg-[#C66B4E] border-[#C66B4E] text-white'
                        : 'bg-transparent border-[#D7B77C]/40 text-[#77716C]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    step.id
                  )}
                </span>

                <span
                  className={`text-xs sm:text-sm tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#241B1A] font-semibold'
                      : isCompleted
                        ? 'text-[#C66B4E] font-medium'
                        : 'text-[#77716C]'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
