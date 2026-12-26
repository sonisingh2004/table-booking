import heroInterior from '../assets/images/hero-interior.jpg';
import aboutTable from '../assets/images/about-table.jpg';
import expGathering from '../assets/images/exp-gathering.jpg';
import expCelebration from '../assets/images/exp-celebration.jpg';
import gallery1 from '../assets/images/gallery-1.jpg';
import gallery3 from '../assets/images/gallery-3.jpg';
import reservationBg from '../assets/images/reservation-bg.jpg';

export const HOTEL_HERO = {
  eyebrow: 'YOUR STAY BEGINS HERE',
  heading: 'Find Your Perfect Stay',
  description:
    'Explore a calm, contemporary stay experience at Shakti Heritage Inn, Bhubaneswar. Select your dates and party size to preview room options.',
  image: expGathering,
  imageAlt:
    'Warmly lit interior ambiance at Shakti Heritage Inn in Bhubaneswar',
};

export const HOTEL_LIMITS = {
  minAdults: 1,
  maxAdults: 10,
  minChildren: 0,
  maxChildren: 6,
  minRooms: 1,
  maxRooms: 5,
};

export const ROOM_CATEGORIES = ['All', 'Classic', 'Deluxe', 'Suite'];

// Temporary demonstration room entries for Phase 4 frontend preview.
// Replace with verified room inventory, sizes, bed types, amenities, and pricing from backend in Phase 5+.
export const SAMPLE_ROOMS = [
  {
    id: 'sample-room-1',
    category: 'Classic',
    name: 'Heritage Classic Room (Sample)',
    maxGuests: 2,
    shortDescription:
      'A serene, thoughtfully appointed room concept designed for restful stays in Bhubaneswar.',
    fullDescription:
      'Designed with warm textures, soft ambient lighting, and calm contemporary proportions. This sample entry represents a standard guest room awaiting verified specifications from the hotel.',
    bedConfiguration: 'Configuration to be confirmed',
    roomSize: null,
    pricePerNight: null,
    amenities: [],
    images: [
      {
        src: expGathering,
        alt: 'Warmly lit contemporary hospitality interior',
      },
      {
        src: gallery1,
        alt: 'Brass pendant lighting and carved wood architectural detail',
      },
      {
        src: aboutTable,
        alt: 'Handcrafted stoneware and warm hospitality details',
      },
    ],
  },
  {
    id: 'sample-room-2',
    category: 'Deluxe',
    name: 'Shakti Deluxe Room (Sample)',
    maxGuests: 3,
    shortDescription:
      'Spacious sample accommodation layout with warm wood accents and refined evening lighting.',
    fullDescription:
      'An elevated stay concept pairing contemporary comfort with subtle regional warmth. Exact room dimensions, bed configuration, and verified amenities will be connected once confirmed.',
    bedConfiguration: 'Configuration to be confirmed',
    roomSize: null,
    pricePerNight: null,
    amenities: [],
    images: [
      {
        src: heroInterior,
        alt: 'Contemporary luxury interior with dark wood and antique brass accents',
      },
      {
        src: expCelebration,
        alt: 'Warm evening lighting and floral hospitality details',
      },
      {
        src: gallery3,
        alt: 'Warm heritage setting with traditional brass accents',
      },
    ],
  },
  {
    id: 'sample-room-3',
    category: 'Suite',
    name: 'Heritage Signature Suite (Sample)',
    maxGuests: 4,
    shortDescription:
      'An expansive suite preview suited for families or extended stays seeking extra privacy.',
    fullDescription:
      'A generous suite concept featuring separate lounging space and calm ambient lighting. Final suite details, verified inclusions, and nightly rates will be populated from the hotel inventory.',
    bedConfiguration: 'Configuration to be confirmed',
    roomSize: null,
    pricePerNight: null,
    amenities: [],
    images: [
      {
        src: reservationBg,
        alt: 'Softly lit luxury hospitality space with warm candlelight',
      },
      {
        src: expGathering,
        alt: 'Curved velvet seating and warm architectural sconces',
      },
      {
        src: gallery1,
        alt: 'Warm brass lanterns and stone archway detail',
      },
    ],
  },
];

export const COUNTRY_OPTIONS = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Canada',
  'Other',
];

export const INITIAL_HOTEL_BOOKING = {
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  numberOfRooms: 1,
  selectedRoomId: '',
  guestName: '',
  email: '',
  mobile: '',
  country: 'India',
  specialRequests: '',
};
