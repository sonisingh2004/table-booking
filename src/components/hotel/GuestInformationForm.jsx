import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COUNTRY_OPTIONS } from '../../data/hotelData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidMobileForCountry(value, country) {
  const digits = value.replace(/[\s\-()]/g, '');
  if (country === 'India') {
    return (
      /^\+91[6-9]\d{9}$/.test(digits) ||
      /^91[6-9]\d{9}$/.test(digits) ||
      /^[6-9]\d{9}$/.test(digits)
    );
  }
  return /^\+?\d{7,15}$/.test(digits);
}

export default function GuestInformationForm({
  data,
  onChange,
  onBack,
  onNext,
}) {
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field, value) => {
    onChange(field, value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!data.guestName.trim() || data.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.mobile.trim() || !isValidMobileForCountry(data.mobile, data.country)) {
      nextErrors.mobile =
        data.country === 'India'
          ? 'Please enter a valid 10-digit Indian mobile number.'
          : 'Please enter a valid mobile number (7–15 digits).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#D7B77C]/35 p-6 sm:p-8 lg:p-10 space-y-7"
    >
      <div className="border-b border-[#D7B77C]/20 pb-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C66B4E] font-semibold">
          GUEST INFORMATION
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#241B1A] font-medium">
          Your Contact Details
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="guestName"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2"
          >
            Full Name *
          </label>
          <input
            id="guestName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={data.guestName}
            onChange={(e) => handleFieldChange('guestName', e.target.value)}
            aria-invalid={Boolean(errors.guestName)}
            className={`w-full px-4 py-3.5 bg-[#F8F5EF]/30 border text-sm text-[#241B1A] focus:outline-none ${
              errors.guestName
                ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
                : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
            }`}
          />
          {errors.guestName && (
            <p role="alert" className="mt-1.5 text-xs text-[#C66B4E] font-medium">
              {errors.guestName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="hotelEmail"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2"
          >
            Email Address *
          </label>
          <input
            id="hotelEmail"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-4 py-3.5 bg-[#F8F5EF]/30 border text-sm text-[#241B1A] focus:outline-none ${
              errors.email
                ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
                : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
            }`}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs text-[#C66B4E] font-medium">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="hotelCountry"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2"
          >
            Country *
          </label>
          <select
            id="hotelCountry"
            value={data.country}
            onChange={(e) => handleFieldChange('country', e.target.value)}
            className="w-full px-4 py-3.5 bg-[#F8F5EF]/30 border border-[#D7B77C]/40 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:outline-none"
          >
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="hotelMobile"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2"
          >
            Mobile Number *
          </label>
          <input
            id="hotelMobile"
            type="tel"
            autoComplete="tel"
            placeholder={
              data.country === 'India' ? '+91 98765 43210' : '+1 555 010 9999'
            }
            value={data.mobile}
            onChange={(e) => handleFieldChange('mobile', e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            className={`w-full px-4 py-3.5 bg-[#F8F5EF]/30 border text-sm text-[#241B1A] focus:outline-none ${
              errors.mobile
                ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
                : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
            }`}
          />
          {errors.mobile && (
            <p role="alert" className="mt-1.5 text-xs text-[#C66B4E] font-medium">
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="hotelRequests"
          className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2"
        >
          Special Requests{' '}
          <span className="text-[#77716C] font-normal">(Optional)</span>
        </label>
        <textarea
          id="hotelRequests"
          rows={3}
          placeholder="Arrival notes, preferences, or special requests..."
          value={data.specialRequests}
          onChange={(e) => handleFieldChange('specialRequests', e.target.value)}
          className="w-full px-4 py-3 bg-[#F8F5EF]/30 border border-[#D7B77C]/40 text-sm text-[#241B1A] focus:border-[#C66B4E] focus:outline-none resize-y"
        />
      </div>

      <div className="pt-4 border-t border-[#D7B77C]/20 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#241B1A]/30 text-xs uppercase tracking-[0.2em] font-medium text-[#241B1A] hover:border-[#C66B4E] hover:text-[#C66B4E] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#241B1A] text-[#F8F5EF] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C66B4E] transition-colors cursor-pointer"
        >
          <span>Continue to Review</span>
          <ArrowRight className="w-4 h-4 text-[#D7B77C] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
