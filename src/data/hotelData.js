import lobbyLounge from '../assets/images/real/lobby-lounge.jpg';
import lobbyWide from '../assets/images/real/lobby-wide.jpg';
import reception from '../assets/images/real/reception.jpg';
import roomDeluxe from '../assets/images/real/room-deluxe.jpg';
import roomSuperDeluxe from '../assets/images/real/room-super-deluxe.jpg';
import roomSuite from '../assets/images/real/room-suite.jpg';
import exterior from '../assets/images/real/exterior.jpg';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';

export const HOTEL_HERO = {
  eyebrow: 'YOUR STAY BEGINS HERE',
  heading: 'Find Your Perfect Stay',
  description:
    'Explore comfortable boutique stays at Shakti Heritage Inn in Bapuji Nagar, Bhubaneswar. Select your dates and party size to view room options.',
  image: exterior,
  imageAlt:
    'Shakti Heritage Inn illuminated building exterior in Bapuji Nagar, Bhubaneswar',
};

export const HOTEL_LIMITS = {
  minAdults: 1,
  maxAdults: 10,
  minChildren: 0,
  maxChildren: 6,
  minRooms: 1,
  maxRooms: 5,
};

export const ROOM_CATEGORIES = ['All', 'Deluxe', 'Super Deluxe', 'Family', 'Suite'];

export const SAMPLE_ROOMS = [
  {
    id: 'deluxe-ac-room',
    category: 'Deluxe',
    name: 'Deluxe AC Room',
    maxGuests: 2,
    shortDescription:
      'Well-maintained air-conditioned room with King or Queen bedding, work desk, and city views.',
    fullDescription:
      'Comfortable air-conditioned accommodation designed for restful business or leisure stays in Bapuji Nagar, featuring free Wi-Fi, a flat-screen TV, electric kettle, and private bathroom.',
    bedConfiguration: 'King or Queen Bed',
    roomSize: null,
    pricePerNight: null,
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat-Screen TV',
      'Work Desk',
      'Electric Kettle',
      'Private Bathroom',
    ],
    images: [
      {
        src: roomDeluxe,
        alt: 'Deluxe AC Room with warm cove ceiling lighting and king bed at Shakti Heritage Inn',
      },
      {
        src: lobbyLounge,
        alt: 'Warmly lit lobby lounge with display niches at Shakti Heritage Inn',
      },
      {
        src: reception,
        alt: 'Front desk reception at Shakti Heritage Inn',
      },
    ],
  },
  {
    id: 'super-deluxe-ac-room',
    category: 'Super Deluxe',
    name: 'Super Deluxe AC Room',
    maxGuests: 3,
    shortDescription:
      'Upgraded spacious layout with four-poster bedding, study desk, wardrobe, and warm lighting.',
    fullDescription:
      'An upgraded, spacious air-conditioned room with four-poster wood bedding, study desk, free Wi-Fi, flat-screen TV, electric kettle, and private bath—ideal for guests seeking extra comfort.',
    bedConfiguration: 'King Bed',
    roomSize: null,
    pricePerNight: null,
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat-Screen TV',
      'Electric Kettle',
      'Work Desk',
      'Private Bathroom',
    ],
    images: [
      {
        src: roomSuperDeluxe,
        alt: 'Super Deluxe AC Room with four-poster bed and study desk at Shakti Heritage Inn',
      },
      {
        src: roomDeluxe,
        alt: 'Warm cove lighting and bedside lamps',
      },
      {
        src: heritageSculpture,
        alt: 'Carved stone heritage sculpture inside Shakti Heritage Inn',
      },
    ],
  },
  {
    id: 'family-room',
    category: 'Family',
    name: 'Family Room',
    maxGuests: 4,
    shortDescription:
      'Generous layout tailored for families or small groups, with comfortable seating and dining space.',
    fullDescription:
      'Spacious air-conditioned family accommodation featuring a sitting area, dining table, free Wi-Fi, flat-screen TV, and modern amenities for a relaxed group stay in Bhubaneswar.',
    bedConfiguration: 'Double / Family Configuration',
    roomSize: null,
    pricePerNight: null,
    amenities: [
      'Air Conditioning',
      'Sitting Area',
      'Free Wi-Fi',
      'Flat-Screen TV',
      'Electric Kettle',
      'Private Bathroom',
    ],
    images: [
      {
        src: roomSuite,
        alt: 'Spacious sitting and dining area in Family & Suite accommodation at Shakti Heritage Inn',
      },
      {
        src: roomSuperDeluxe,
        alt: 'Four-poster bedroom area at Shakti Heritage Inn',
      },
      {
        src: lobbyWide,
        alt: 'Marble-floored lobby lounge at Shakti Heritage Inn',
      },
    ],
  },
  {
    id: 'heritage-suite',
    category: 'Suite',
    name: 'Suite',
    maxGuests: 4,
    shortDescription:
      'Our largest room tier offering a dedicated living and dining area for extended or luxury stays.',
    fullDescription:
      'The most spacious accommodation tier at Shakti Heritage Inn, offering an expanded living room, dining table, air conditioning, free Wi-Fi, flat-screen TV, and attentive room service.',
    bedConfiguration: 'King Bed + Living Area',
    roomSize: null,
    pricePerNight: null,
    amenities: [
      'Expanded Living Space',
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat-Screen TV',
      'Electric Kettle',
      'Private Bathroom',
    ],
    images: [
      {
        src: roomSuite,
        alt: 'Suite living room with sofa seating and dining table at Shakti Heritage Inn',
      },
      {
        src: roomDeluxe,
        alt: 'Suite bedroom with warm cove lighting',
      },
      {
        src: exterior,
        alt: 'Shakti Heritage Inn exterior in Bhubaneswar',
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
