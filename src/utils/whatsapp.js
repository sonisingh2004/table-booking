import { calculateNights, formatStayDate } from './hotelDateUtils.js';

const PLACEHOLDER_TOKENS = new Set([
  'ADD_HOTEL_WHATSAPP_NUMBER',
  'ADD_RESTAURANT_WHATSAPP_NUMBER',
]);

/**
 * Validates and normalizes a WhatsApp Business phone number.
 * Expects country code included (e.g. 91 + 10-digit Indian number = 12 digits),
 * with no '+' or punctuation, though accidental spaces/hyphens/+ are stripped.
 */
export function validateWhatsAppNumber(rawNumber) {
  if (typeof rawNumber !== 'string') {
    return {
      valid: false,
      normalized: '',
      error: 'WhatsApp number is not configured.',
    };
  }

  const trimmed = rawNumber.trim();
  if (!trimmed || PLACEHOLDER_TOKENS.has(trimmed)) {
    return {
      valid: false,
      normalized: '',
      error: 'WhatsApp booking is not configured yet.',
    };
  }

  if (/[a-zA-Z]/.test(trimmed)) {
    return {
      valid: false,
      normalized: '',
      error: 'Configured WhatsApp number contains invalid characters.',
    };
  }

  const normalized = trimmed.replace(/[\s\-()+]/g, '');

  // International E.164 digits without '+': 11 to 15 digits, cannot start with 0.
  if (!/^[1-9]\d{10,14}$/.test(normalized)) {
    return {
      valid: false,
      normalized: '',
      error:
        'Configured WhatsApp number must include a valid country code (e.g., 91 followed by 10 digits).',
    };
  }

  return { valid: true, normalized };
}

/**
 * Builds a safe https://wa.me/<number>?text=<encoded> Click-to-Chat URL.
 */
export function buildWhatsAppUrl(rawNumber, message) {
  const check = validateWhatsAppNumber(rawNumber);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  if (typeof message !== 'string' || !message.trim()) {
    return { ok: false, error: 'Booking message cannot be empty.' };
  }

  const encoded = encodeURIComponent(message);
  return {
    ok: true,
    url: `https://wa.me/${check.normalized}?text=${encoded}`,
  };
}

/**
 * Opens a WhatsApp Click-to-Chat URL synchronously from a user click handler.
 */
export function openWhatsAppUrl(url) {
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.assign(url);
  }
}

function formatReadableDate(dateStr) {
  if (!dateStr) return 'Not specified';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Formats the Hotel Room Booking WhatsApp message.
 */
export function formatHotelWhatsAppMessage(bookingData, room) {
  const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
  const checkInText = formatStayDate(bookingData.checkIn) || bookingData.checkIn;
  const checkOutText =
    formatStayDate(bookingData.checkOut) || bookingData.checkOut;
  const roomName = room?.name || 'Selected Room';
  const specialRequestsText = bookingData.specialRequests?.trim()
    ? bookingData.specialRequests.trim()
    : 'None';

  return [
    '*SHAKTI HERITAGE INN - BHUBANESWAR*',
    '_Hotel Room Enquiry_',
    '--------------------------------',
    '',
    'Namaste Team,',
    'I would like to enquire about a hotel room reservation.',
    '',
    '*STAY DETAILS*',
    `- *Check-in Date:* ${checkInText}`,
    `- *Check-out Date:* ${checkOutText}`,
    `- *Total Nights:* ${nights} ${nights === 1 ? 'Night' : 'Nights'}`,
    `- *Guests:* ${bookingData.adults} ${bookingData.adults === 1 ? 'Adult' : 'Adults'}${bookingData.children > 0 ? `, ${bookingData.children} ${bookingData.children === 1 ? 'Child' : 'Children'}` : ''}`,
    `- *Number of Rooms:* ${bookingData.numberOfRooms}`,
    `- *Selected Room:* ${roomName}`,
    '',
    '*GUEST DETAILS*',
    `- *Full Name:* ${bookingData.guestName.trim()}`,
    `- *Email:* ${bookingData.email.trim()}`,
    `- *Mobile:* ${bookingData.mobile.trim()}`,
    '',
    '*SPECIAL REQUESTS*',
    specialRequestsText,
    '',
    '--------------------------------',
    'Please confirm room availability and share the applicable tariff details.',
    '',
    'Thank you!',
  ].join('\n');
}

/**
 * Formats the Restaurant Table Reservation WhatsApp message.
 */
export function formatRestaurantWhatsAppMessage(reservationData) {
  const diningDateText = formatReadableDate(reservationData.diningDate);
  const occasionText = reservationData.occasion?.trim() || 'Regular Dining';
  const specialRequestsText = reservationData.specialRequests?.trim()
    ? reservationData.specialRequests.trim()
    : 'None';

  return [
    '*SHAKTI HERITAGE INN - BHUBANESWAR*',
    '_Restaurant Table Reservation Request_',
    '--------------------------------',
    '',
    'Namaste Team,',
    'I would like to request a table reservation.',
    '',
    '*DINING DETAILS*',
    `- *Dining Date:* ${diningDateText}`,
    `- *Preferred Time:* ${reservationData.preferredTime}`,
    `- *Number of Guests:* ${reservationData.guestCount} ${reservationData.guestCount === 1 ? 'Guest' : 'Guests'}`,
    `- *Occasion:* ${occasionText}`,
    '',
    '*CUSTOMER DETAILS*',
    `- *Full Name:* ${reservationData.customerName.trim()}`,
    `- *Email:* ${reservationData.email.trim()}`,
    `- *Mobile:* ${reservationData.mobile.trim()}`,
    '',
    '*SPECIAL REQUESTS*',
    specialRequestsText,
    '',
    '--------------------------------',
    'Please confirm table availability for our visit.',
    '',
    'Thank you!',
  ].join('\n');
}
