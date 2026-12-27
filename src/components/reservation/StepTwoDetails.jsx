import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidIndianMobile(value) {
  const digits = value.replace(/[\s\-()]/g, '');
  if (/^\+91[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  if (/^[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

export default function StepTwoDetails({ data, onChange, onBack, onNext }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    const trimmedName = data.customerName.trim();
    const trimmedEmail = data.email.trim();
    const trimmedMobile = data.mobile.trim();

    if (!trimmedName) {
      nextErrors.customerName = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.customerName = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMobile) {
      nextErrors.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianMobile(trimmedMobile)) {
      nextErrors.mobile =
        'Please enter a valid 10-digit Indian mobile number (e.g., 9876543210 or +91 9876543210).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFieldChange = (field, value) => {
    onChange(field, value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {/* Full Name */}
      <div>
        <label
          htmlFor="customerName"
          className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2.5"
        >
          Full Name *
        </label>
        <input
          id="customerName"
          name="customerName"
          type="text"
          autoComplete="name"
          placeholder="Enter your full name"
          value={data.customerName}
          onChange={(e) => handleFieldChange('customerName', e.target.value)}
          aria-invalid={Boolean(errors.customerName)}
          aria-describedby={errors.customerName ? 'customerName-error' : undefined}
          className={`w-full px-4 py-3.5 bg-white border text-sm text-[#241B1A] placeholder:text-[#77716C]/60 transition-colors focus:outline-none ${
            errors.customerName
              ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
              : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
          }`}
        />
        {errors.customerName && (
          <p
            id="customerName-error"
            role="alert"
            className="mt-1.5 text-xs text-[#C66B4E] font-medium"
          >
            {errors.customerName}
          </p>
        )}
      </div>

      {/* Email & Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2.5"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`w-full px-4 py-3.5 bg-white border text-sm text-[#241B1A] placeholder:text-[#77716C]/60 transition-colors focus:outline-none ${
              errors.email
                ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
                : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
            }`}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 text-xs text-[#C66B4E] font-medium"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2.5"
          >
            Mobile Number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={data.mobile}
            onChange={(e) => handleFieldChange('mobile', e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'mobile-error' : undefined}
            className={`w-full px-4 py-3.5 bg-white border text-sm text-[#241B1A] placeholder:text-[#77716C]/60 transition-colors focus:outline-none ${
              errors.mobile
                ? 'border-[#C66B4E] ring-1 ring-[#C66B4E]/30'
                : 'border-[#D7B77C]/40 focus:border-[#C66B4E]'
            }`}
          />
          {errors.mobile && (
            <p
              id="mobile-error"
              role="alert"
              className="mt-1.5 text-xs text-[#C66B4E] font-medium"
            >
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label
          htmlFor="specialRequests"
          className="block text-xs uppercase tracking-[0.2em] text-[#C66B4E] font-semibold mb-2.5"
        >
          Special Requests{' '}
          <span className="text-[#77716C] font-normal">(Optional)</span>
        </label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          rows={4}
          placeholder="Dietary preferences, seating notes, or celebration details..."
          value={data.specialRequests}
          onChange={(e) => handleFieldChange('specialRequests', e.target.value)}
          className="w-full px-4 py-3 bg-white border border-[#D7B77C]/40 text-sm text-[#241B1A] placeholder:text-[#77716C]/60 focus:border-[#C66B4E] focus:outline-none transition-colors resize-y"
        />
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#D7B77C]/25 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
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
