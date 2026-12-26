import { useState } from 'react';
import { AlertCircle, ArrowLeft, Edit3, Info } from 'lucide-react';
import { BRAND } from '../../data/homeContent';
import { RESTAURANT_WHATSAPP_NUMBER } from '../../config/whatsapp';
import {
  buildWhatsAppUrl,
  formatRestaurantWhatsAppMessage,
  openWhatsAppUrl,
} from '../../utils/whatsapp';
import WhatsAppIcon from '../WhatsAppIcon';

function formatSummaryDate(dateStr) {
  if (!dateStr) return 'Not selected';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function StepThreeReview({
  data,
  onEditStep,
  onBack,
  onSubmitDemo,
}) {
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [configError, setConfigError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfigError('');

    if (
      !data.diningDate ||
      !data.preferredTime ||
      !data.guestCount ||
      !data.customerName.trim() ||
      !data.email.trim() ||
      !data.mobile.trim()
    ) {
      setError(
        'Some required reservation details are missing. Please review your entries.'
      );
      return;
    }

    if (!confirmed) {
      setError('Please confirm that your reservation details above are correct.');
      return;
    }
    setError('');

    const message = formatRestaurantWhatsAppMessage(data);
    const result = buildWhatsAppUrl(RESTAURANT_WHATSAPP_NUMBER, message);

    if (!result.ok) {
      setConfigError(
        'Restaurant WhatsApp booking is not configured yet. Please check back soon or contact the restaurant directly. Your entered reservation details have been preserved.'
      );
      return;
    }

    openWhatsAppUrl(result.url);
    onSubmitDemo();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Visit Details Card */}
      <div className="bg-white border border-[#B99A62]/30 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#B99A62]/20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#642B35] font-semibold">
              VISIT SUMMARY
            </p>
            <h3 className="font-serif text-2xl text-[#211B1B] mt-0.5">
              {BRAND.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#642B35] hover:text-[#211B1B] transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Date
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {formatSummaryDate(data.diningDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Preferred Time
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.preferredTime}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Party Size
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {data.guestCount} {data.guestCount === 1 ? 'Guest' : 'Guests'}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Occasion
            </dt>
            <dd className="font-medium text-[#211B1B]">
              {data.occasion || 'Regular Dining'}
            </dd>
          </div>
        </dl>
      </div>

      {/* Guest Details Card */}
      <div className="bg-white border border-[#B99A62]/30 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#B99A62]/20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#642B35] font-semibold">
            GUEST DETAILS
          </p>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#642B35] hover:text-[#211B1B] transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Full Name
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.customerName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Email Address
            </dt>
            <dd className="font-medium text-[#211B1B] break-all">{data.email}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
              Mobile Number
            </dt>
            <dd className="font-medium text-[#211B1B]">{data.mobile}</dd>
          </div>
          {data.specialRequests.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.16em] text-[#77716C] mb-1">
                Special Requests
              </dt>
              <dd className="text-[#211B1B] leading-relaxed">
                {data.specialRequests}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* WhatsApp Request Notice */}
      <div className="bg-[#211B1B]/5 border border-[#B99A62]/30 p-4 flex items-start gap-3 text-xs text-[#77716C] leading-relaxed">
        <Info
          className="w-4 h-4 text-[#B99A62] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p>
          Your booking details are ready. Continuing will open WhatsApp with a
          pre-filled request for our restaurant team—press Send in WhatsApp to
          submit. Table availability will be confirmed directly by our team.
        </p>
      </div>

      {/* Confirmation Checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => {
              setConfirmed(e.target.checked);
              if (e.target.checked) setError('');
            }}
            className="mt-1 h-4 w-4 accent-[#642B35] cursor-pointer"
          />
          <span className="text-sm text-[#211B1B]">
            I confirm that the reservation details above are correct.
          </span>
        </label>
        {error && (
          <p role="alert" className="mt-2 text-xs text-[#642B35] font-medium">
            {error}
          </p>
        )}
      </div>

      {configError && (
        <div
          role="alert"
          className="bg-[#642B35]/10 border border-[#642B35]/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#642B35]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{configError}</p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#B99A62]/25 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#211B1B]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#211B1B] hover:border-[#642B35] hover:text-[#642B35] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1F7A4C] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#175F3B] transition-colors cursor-pointer shadow-sm"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Continue to WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
