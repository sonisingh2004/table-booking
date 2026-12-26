import exterior from '../assets/images/real/exterior.jpg';
import lobbyLounge from '../assets/images/real/lobby-lounge.jpg';
import lobbyWide from '../assets/images/real/lobby-wide.jpg';
import reception from '../assets/images/real/reception.jpg';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';
import roomDeluxe from '../assets/images/real/room-deluxe.jpg';
import roomSuperDeluxe from '../assets/images/real/room-super-deluxe.jpg';
import roomSuite from '../assets/images/real/room-suite.jpg';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';
import restaurantWindow from '../assets/images/real/restaurant-window.jpg';
import diningBanquet from '../assets/images/real/dining-banquet.jpg';
import dish1 from '../assets/images/dish-1.jpg';
import dish2 from '../assets/images/dish-2.jpg';

export const GALLERY_HERO = {
  eyebrow: 'VISUAL JOURNAL',
  heading: 'Inside Shakti.',
  description: 'Explore the property, rooms, and dining spaces of Shakti Heritage Inn.',
  image: lobbyLounge,
  imageAlt:
    'Warmly lit lobby lounge with wooden niches and chandelier at Shakti Heritage Inn',
};

export const GALLERY_CATEGORIES = [
  'All',
  'Restaurant Interiors',
  'Food & Presentation',
  'Dining Experience',
  'Special Occasions',
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Shakti Heritage Inn Exterior',
    category: 'Restaurant Interiors',
    image: exterior,
    alt: 'Shakti Heritage Inn and Shakti Swaad Multi-Cuisine Restaurant facade in Bapuji Nagar, Bhubaneswar',
    span: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'g-2',
    title: 'Lobby Lounge & Art Niches',
    category: 'Restaurant Interiors',
    image: lobbyLounge,
    alt: 'Warm wood-paneled display niches, chandelier, and green marble floor in the lobby lounge',
    span: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'g-3',
    title: 'Shakti Swaad Dining Hall',
    category: 'Dining Experience',
    image: restaurantMain,
    alt: 'Shakti Swaad Multi-Cuisine Restaurant with wooden coffered ceiling and pendant lighting',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-4',
    title: 'The Reception',
    category: 'Restaurant Interiors',
    image: reception,
    alt: 'Backlit Shakti reception desk with warm wooden paneling',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-5',
    title: 'Banquet & Celebration Hall',
    category: 'Special Occasions',
    image: diningBanquet,
    alt: 'Stone-textured dining hall prepared for group celebrations and gatherings',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-6',
    title: 'Super Deluxe AC Room',
    category: 'Restaurant Interiors',
    image: roomSuperDeluxe,
    alt: 'Super Deluxe AC Room with four-poster bed and study desk',
    span: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'g-7',
    title: 'Suite Living & Dining Area',
    category: 'Restaurant Interiors',
    image: roomSuite,
    alt: 'Spacious suite living room with sofa seating and dining table',
    span: 'md:col-span-7 md:row-span-1',
  },
  {
    id: 'g-8',
    title: 'Window Table at Shakti Swaad',
    category: 'Dining Experience',
    image: restaurantWindow,
    alt: 'Intimate round table by sheer-curtained window with olive pendant lamp',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-9',
    title: 'Deluxe AC Room',
    category: 'Restaurant Interiors',
    image: roomDeluxe,
    alt: 'Deluxe AC Room with warm cove ceiling lighting and king bed',
    span: 'md:col-span-3 md:row-span-1',
  },
  {
    id: 'g-10',
    title: 'Heritage Sculpture Detail',
    category: 'Restaurant Interiors',
    image: heritageSculpture,
    alt: 'Carved stone heritage sculpture flanked by bamboo plants',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-11',
    title: 'Grand Lobby Entrance',
    category: 'Special Occasions',
    image: lobbyWide,
    alt: 'Marble-floored waiting lounge and entrance at Shakti Heritage Inn',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-12',
    title: 'Culinary Craft (Sample)',
    category: 'Food & Presentation',
    image: dish1,
    alt: 'Slow-cooked saffron curry in a hammered copper bowl',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-13',
    title: 'Tandoori Selection (Sample)',
    category: 'Food & Presentation',
    image: dish2,
    alt: 'Charred tandoori skewers plated on matte charcoal ceramic',
    span: 'md:col-span-4 md:row-span-1',
  },
];
