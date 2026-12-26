import reservationBg from '../assets/images/reservation-bg.jpg';

export const RESERVATION_HERO = {
  eyebrow: 'A TABLE AWAITS',
  heading: 'Reserve Your Dining Experience',
  description:
    'Select your preferred dining date, party size, and time to prepare a table reservation request at Shakti Heritage Inn, Bhubaneswar.',
  image: reservationBg,
  imageAlt:
    'Softly lit luxury dining table with crystal glassware and warm candlelight at Shakti Heritage Inn',
};

export const RESERVATION_STEPS = [
  { id: 1, label: 'Your Visit' },
  { id: 2, label: 'Your Details' },
  { id: 3, label: 'Review & Submit' },
];

export const GUEST_LIMITS = {
  min: 1,
  max: 12,
};

export const SAMPLE_TIME_SLOTS = {
  lunch: ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM'],
  dinner: ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'],
};

export const OCCASION_OPTIONS = [
  'Regular Dining',
  'Birthday',
  'Anniversary',
  'Family Gathering',
  'Business Dinner',
  'Other',
];

export const INITIAL_RESERVATION_DATA = {
  diningDate: '',
  guestCount: 2,
  preferredTime: '',
  occasion: 'Regular Dining',
  customerName: '',
  email: '',
  mobile: '',
  specialRequests: '',
};

export const RESERVATION_INFO_PANEL = {
  eyebrow: 'DINING INFORMATION',
  heading: 'Planning Your Visit',
  welcome:
    'We look forward to welcoming you to Shakti Heritage Inn for an unhurried, memorable dining experience in Bhubaneswar.',
  experienceNote:
    'Whether you are joining us for an intimate evening, a family meal, or a special occasion, sharing your preferences helps us prepare for your arrival.',
  groupNote:
    'For parties larger than 12 guests, please contact the restaurant directly so our team can assist with seating arrangements.',
  phaseNote:
    'Frontend Demonstration: Live table availability and booking confirmation will be connected in the next backend phase.',
};
