import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BedDouble } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import ReservationProgress from '../components/reservation/ReservationProgress';
import StepOneVisit from '../components/reservation/StepOneVisit';
import StepTwoDetails from '../components/reservation/StepTwoDetails';
import StepThreeReview from '../components/reservation/StepThreeReview';
import ReservationSuccess from '../components/reservation/ReservationSuccess';
import ReservationInfoPanel from '../components/reservation/ReservationInfoPanel';
import {
  INITIAL_RESERVATION_DATA,
  RESERVATION_HERO,
} from '../data/reservationData';

export default function ReservationPage() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(INITIAL_RESERVATION_DATA);
  const formSectionRef = useRef(null);

  const scrollToFormTop = () => {
    formSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const goToStep = (nextStep) => {
    setStep(nextStep);
    scrollToFormTop();
  };

  const handleDemoSubmit = () => {
    setIsSubmitted(true);
    scrollToFormTop();
  };

  const handleReset = () => {
    setFormData(INITIAL_RESERVATION_DATA);
    setStep(1);
    setIsSubmitted(false);
    scrollToFormTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#241B1A]">
      <Navbar />

      <main className="flex-1">
        {/* A. Reservation Hero */}
        <PageHero
          eyebrow={RESERVATION_HERO.eyebrow}
          heading={RESERVATION_HERO.heading}
          description={RESERVATION_HERO.description}
          image={RESERVATION_HERO.image}
          imageAlt={RESERVATION_HERO.imageAlt}
        />

        {/* Clear Separation Banner: Switch to Hotel Stay */}
        <div className="bg-[#241B1A] text-[#F8F5EF] border-y border-[#D7B77C]/25">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="uppercase tracking-[0.2em] text-[#D7B77C] font-medium">
              Shakti Swaad • Table Reservations
            </span>
            <Link
              to="/hotel-booking"
              className="inline-flex items-center gap-2 text-[#F8F5EF]/85 hover:text-[#C66B4E] transition-colors"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#D7B77C]" aria-hidden="true" />
              <span>Looking to book a Hotel Room? Switch to Hotel Stay →</span>
            </Link>
          </div>
        </div>

        {/* B. Multi-Step Booking Interface */}
        <section
          ref={formSectionRef}
          className="py-16 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Main Reservation Area */}
              <div className="lg:col-span-8">
                <ReservationProgress
                  currentStep={step}
                  isSubmitted={isSubmitted}
                />

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <ReservationSuccess
                      key="success"
                      data={formData}
                      onReset={handleReset}
                    />
                  ) : (
                    <motion.div
                      key={`step-${step}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl bg-[#F5F0E7] sm:bg-white/85 sm:border sm:border-[#B99A62]/30 sm:p-8 lg:p-10 shadow-sm"
                    >
                      {step === 1 && (
                        <StepOneVisit
                          data={formData}
                          onChange={handleFieldChange}
                          onNext={() => goToStep(2)}
                        />
                      )}
                      {step === 2 && (
                        <StepTwoDetails
                          data={formData}
                          onChange={handleFieldChange}
                          onBack={() => goToStep(1)}
                          onNext={() => goToStep(3)}
                        />
                      )}
                      {step === 3 && (
                        <StepThreeReview
                          data={formData}
                          onEditStep={(target) => goToStep(target)}
                          onBack={() => goToStep(2)}
                          onSubmitDemo={handleDemoSubmit}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Secondary Information Panel */}
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <ReservationInfoPanel />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
