import lobbyLounge from '../assets/images/real/lobby-lounge.jpg';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';
import restaurantWindow from '../assets/images/real/restaurant-window.jpg';
import diningBanquet from '../assets/images/real/dining-banquet.jpg';
import reception from '../assets/images/real/reception.jpg';
import exterior from '../assets/images/real/exterior.jpg';
import roomDeluxe from '../assets/images/real/room-deluxe.jpg';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';
import dishPaneerParatha from '../assets/images/real/dish-paneer-paratha.jpg';
import dishEggMasala from '../assets/images/real/dish-egg-masala.jpg';
import dishHakkaNoodles from '../assets/images/real/dish-hakka-noodles.jpg';
import dish3 from '../assets/images/dish-3.jpg';
import reservationBg from '../assets/images/reservation-bg.jpg';

export const BRAND = {
  name: 'Shakti Heritage Inn',
  shortName: 'Shakti Heritage',
  location: 'Bhubaneswar, Odisha, India',
  tagline: 'Contemporary Indian Dining & Hospitality',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Hotel Stay', to: '/hotel-booking' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'BHUBANESWAR, ODISHA • SHAKTI SWAAD & HERITAGE DINING',
  headline: 'Where Warmth, Craft & Hospitality Come Together.',
  description:
    'Reserve your dining table at Shakti Swaad, Shakti Heritage Inn, Bhubaneswar.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Reserve a Table',
  image: lobbyLounge,
  imageAlt:
    'Warmly lit lobby lounge at Shakti Heritage Inn featuring wood-paneled display niches, chandelier, and marble flooring',
};

export const ABOUT_CONTENT = {
  sectionNumber: '01',
  eyebrow: 'A PLACE TO GATHER',
  heading: 'Hospitality That Feels Like Home.',
  description:
    'At Shakti Heritage Inn, dining is about more than what is served at the table. It is about the atmosphere, the flavours and the moments shared with the people who matter.',
  ctaLabel: 'Discover Our Story',
  image: heritageSculpture,
  imageAlt:
    'Carved stone heritage sculpture flanked by greenery inside Shakti Heritage Inn',
};

export const SIGNATURE_DISHES = {
  eyebrow: 'SHAKTI SWAAD MENU',
  heading: 'A Taste Worth Remembering.',
  description:
    'Popular North Indian, Indo-Chinese, and homestyle favourites from our kitchen in Bapuji Nagar.',
  note: 'Listed prices reflect published Swiggy/restaurant rates; live dine-in menu confirmed at the restaurant.',
  ctaLabel: 'Explore Full Menu',
  items: [
    {
      id: 'real-paneer-paratha',
      category: 'Breads & Breakfast • ₹150',
      name: 'Paneer Paratha (1 pc)',
      description:
        'Bestseller stuffed whole-wheat flatbread filled with seasoned cottage cheese and fresh herbs.',
      image: dishPaneerParatha,
      imageAlt: 'Golden Paneer Paratha served with butter and accompaniments',
      aspect: 'tall',
    },
    {
      id: 'real-jeera-chicken',
      category: 'Combos & Meals • ₹199',
      name: 'Jeera Rice & Chicken Curry Combo',
      description:
        'Fragrant cumin-tempered basmati rice paired with homestyle chicken curry.',
      image: dish3,
      imageAlt: 'Fragrant rice and curry combo presentation',
      aspect: 'standard',
    },
    {
      id: 'real-egg-masala',
      category: 'Main Course • ₹240',
      name: 'Egg Masala',
      description:
        'Boiled eggs simmered in a rich home-style onion-tomato masala gravy.',
      image: dishEggMasala,
      imageAlt: 'Indian Egg Masala curry simmered in spiced onion-tomato gravy',
      aspect: 'standard',
    },
    {
      id: 'real-noodles-lollipop',
      category: 'Indo-Chinese • ₹249',
      name: 'Egg Hakka Noodles & Chicken Lollipop',
      description:
        'Wok-tossed egg hakka noodles served alongside crisp, spiced chicken lollipops.',
      image: dishHakkaNoodles,
      imageAlt: 'Wok-tossed Hakka Noodles served fresh',
      aspect: 'tall',
    },
  ],
};

export const DINING_EXPERIENCES = {
  eyebrow: 'THE ATMOSPHERE',
  heading: 'More Than a Meal. A Memorable Experience.',
  description:
    'Whether it is an intimate dinner, a family gathering or a special occasion, make every visit meaningful.',
  highlights: [
    {
      id: 'family-dining',
      number: '01',
      title: 'Family Dining',
      description:
        'Unforced warmth and generous shared plates designed for unhurried conversations around the table.',
      image: restaurantMain,
      imageAlt: 'Shakti Swaad dining room with warm wood ceiling and family tables',
    },
    {
      id: 'special-celebrations',
      number: '02',
      title: 'Special Celebrations',
      description:
        'Thoughtful candlelit settings and attentive service that honour life’s milestones with quiet grace.',
      image: diningBanquet,
      imageAlt: 'Spacious banquet and celebratory dining hall at Shakti Heritage Inn',
    },
    {
      id: 'memorable-gatherings',
      number: '03',
      title: 'Memorable Gatherings',
      description:
        'An inviting evening ambiance where refined architecture and gentle lighting set the tone for connection.',
      image: restaurantWindow,
      imageAlt: 'Intimate window-side table setting with warm pendant lighting at Shakti Swaad',
    },
  ],
};

export const GALLERY_PREVIEW = {
  eyebrow: 'VISUAL JOURNAL',
  heading: 'A Glimpse Into Shakti.',
  ctaLabel: 'Explore Gallery',
  tiles: [
    {
      id: 'gal-1',
      image: exterior,
      alt: 'Shakti Heritage Inn and Shakti Swaad Multi-Cuisine Restaurant illuminated exterior in Bapuji Nagar',
      caption: 'Shakti Heritage Inn',
      span: 'md:col-span-5 md:row-span-2',
    },
    {
      id: 'gal-2',
      image: restaurantMain,
      alt: 'Shakti Swaad Multi-Cuisine Restaurant main dining room',
      caption: 'Shakti Swaad Dining',
      span: 'md:col-span-4 md:row-span-1',
    },
    {
      id: 'gal-3',
      image: reception,
      alt: 'Warmly backlit reception desk at Shakti Heritage Inn',
      caption: 'The Reception',
      span: 'md:col-span-3 md:row-span-1',
    },
    {
      id: 'gal-4',
      image: roomDeluxe,
      alt: 'Deluxe AC Room with warm cove lighting and king bed',
      caption: 'Deluxe Suites & Rooms',
      span: 'md:col-span-4 md:row-span-1',
    },
    {
      id: 'gal-5',
      image: lobbyLounge,
      alt: 'Lobby lounge with wood display niches and chandelier',
      caption: 'Lobby Lounge',
      span: 'md:col-span-3 md:row-span-1',
    },
  ],
};

// Neutral placeholder structure — replace with verified guest reviews when available.
export const TESTIMONIALS_CONTENT = {
  eyebrow: 'GUEST REFLECTIONS',
  heading: 'Moments Shared. Memories Made.',
  notice:
    'Verified guest reviews will be featured here once published. The quotes below are layout placeholders.',
  items: [
    {
      id: 'placeholder-1',
      quote:
        '“An atmosphere that invites you to slow down—warm lighting, attentive hospitality, and flavours that linger in memory.”',
      attribution: 'Guest Reflection Placeholder',
      context: 'Evening Dining • Bhubaneswar',
    },
    {
      id: 'placeholder-2',
      quote:
        '“Every detail at the table feels considered, from the quiet elegance of the room to the warmth of the welcome.”',
      attribution: 'Guest Reflection Placeholder',
      context: 'Family Gathering • Bhubaneswar',
    },
  ],
};

export const RESERVATION_CTA = {
  eyebrow: 'RESERVATIONS',
  heading: 'Your Table Awaits.',
  description:
    'Make your next dining experience special. Reserve your table at Shakti Heritage Inn.',
  ctaLabel: 'Reserve Your Table',
  image: reservationBg,
  imageAlt: 'Softly lit luxury dining table with crystal glassware and warm candlelight',
};
