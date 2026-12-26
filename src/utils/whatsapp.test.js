import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateWhatsAppNumber,
  buildWhatsAppUrl,
  formatHotelWhatsAppMessage,
  formatRestaurantWhatsAppMessage,
} from './whatsapp.js';

test('validateWhatsAppNumber rejects placeholders and invalid numbers', () => {
  assert.equal(validateWhatsAppNumber('ADD_HOTEL_WHATSAPP_NUMBER').valid, false);
  assert.equal(
    validateWhatsAppNumber('ADD_RESTAURANT_WHATSAPP_NUMBER').valid,
    false
  );
  assert.equal(validateWhatsAppNumber('').valid, false);
  assert.equal(validateWhatsAppNumber('9876543210').valid, false); // missing country code
  assert.equal(validateWhatsAppNumber('00919876543210').valid, false); // starts with 0
});

test('validateWhatsAppNumber accepts and normalizes valid international numbers', () => {
  const res = validateWhatsAppNumber('+91 98765-43210');
  assert.equal(res.valid, true);
  assert.equal(res.normalized, '919876543210');
});

test('buildWhatsAppUrl encodes spaces, newlines, and special characters', () => {
  const result = buildWhatsAppUrl('919876543210', 'Hello & Welcome!\nLine 2');
  assert.equal(result.ok, true);
  assert.equal(
    result.url,
    'https://wa.me/919876543210?text=Hello%20%26%20Welcome!%0ALine%202'
  );
});

test('formatHotelWhatsAppMessage formats stay details, nights, and optional requests', () => {
  const msg = formatHotelWhatsAppMessage(
    {
      checkIn: '2026-12-28',
      checkOut: '2026-12-30',
      adults: 2,
      children: 1,
      numberOfRooms: 1,
      guestName: 'Aarav Patel',
      email: 'aarav@example.com',
      mobile: '+91 9876543210',
      specialRequests: '',
    },
    { name: 'Heritage Classic Room (Sample)' }
  );

  assert.match(msg, /\*STAY DETAILS\*/);
  assert.match(msg, /\*Total Nights:\* 2 Nights/);
  assert.match(msg, /\*Selected Room:\* Heritage Classic Room \(Sample\)/);
  assert.match(msg, /\*Full Name:\* Aarav Patel/);
  assert.match(msg, /\*SPECIAL REQUESTS\*\nNone/);
});

test('formatRestaurantWhatsAppMessage formats dining details and optional requests', () => {
  const msg = formatRestaurantWhatsAppMessage({
    diningDate: '2026-12-29',
    preferredTime: '7:30 PM',
    guestCount: 4,
    occasion: 'Anniversary',
    customerName: 'Meera Das',
    email: 'meera@example.com',
    mobile: '9876543210',
    specialRequests: 'Corner table if possible & vegetarian menu',
  });

  assert.match(msg, /\*DINING DETAILS\*/);
  assert.match(msg, /\*Preferred Time:\* 7:30 PM/);
  assert.match(msg, /\*Number of Guests:\* 4 Guests/);
  assert.match(msg, /\*Occasion:\* Anniversary/);
  assert.match(msg, /Corner table if possible & vegetarian menu/);
});
