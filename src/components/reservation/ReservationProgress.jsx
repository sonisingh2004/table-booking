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
              <div className="h-[2px] w-full bg-[#B99A62]/25 mb-3 overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{
                    width: isCompleted || isActive ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full ${
                    isActive ? 'bg-[#642B35]' : 'bg-[#B99A62]'
                  }`}
                />
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  className={`w-6 h-6 shrink-0 flex items-center justify-center text-xs font-medium border transition-colors duration-300 ${
                    isCompleted
                      ? 'bg-[#B99A62] border-[#B99A62] text-[#211B1B]'
                      : isActive
                        ? 'bg-[#642B35] border-[#642B35] text-white'
                        : 'bg-transparent border-[#B99A62]/40 text-[#77716C]'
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
                      ? 'text-[#211B1B] font-semibold'
                      : isCompleted
                        ? 'text-[#642B35] font-medium'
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
