import heroInterior from '../assets/images/hero-interior.jpg';
import aboutTable from '../assets/images/about-table.jpg';
import dish1 from '../assets/images/dish-1.jpg';
import dish2 from '../assets/images/dish-2.jpg';
import dish3 from '../assets/images/dish-3.jpg';
import dish4 from '../assets/images/dish-4.jpg';
import expFamily from '../assets/images/exp-family.jpg';
import expCelebration from '../assets/images/exp-celebration.jpg';
import expGathering from '../assets/images/exp-gathering.jpg';
import gallery1 from '../assets/images/gallery-1.jpg';
import gallery2 from '../assets/images/gallery-2.jpg';
import gallery3 from '../assets/images/gallery-3.jpg';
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
  eyebrow: 'BHUBANESWAR, ODISHA • BOUTIQUE STAY & DINING',
  headline: 'Where Warmth, Craft & Hospitality Come Together.',
  description:
    'Discover restful boutique stays and contemporary Indian dining at Shakti Heritage Inn, Bhubaneswar.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Reserve a Table',
  image: heroInterior,
  imageAlt:
    'Warmly lit contemporary interior at Shakti Heritage Inn featuring dark wood, brass accents, and candlelit tables',
};

export const ABOUT_CONTENT = {
  sectionNumber: '01',
  eyebrow: 'A PLACE TO GATHER',
  heading: 'Hospitality That Feels Like Home.',
  description:
    'At Shakti Heritage Inn, dining is about more than what is served at the table. It is about the atmosphere, the flavours and the moments shared with the people who matter.',
  ctaLabel: 'Discover Our Story',
  image: aboutTable,
  imageAlt:
    'Intimate table setting with handcrafted stoneware, antique brass cutlery, and warm candlelight at Shakti Heritage Inn',
};

// Sample culinary showcase items for Phase 1 visual development.
// Replace with verified menu items and pricing in a later phase.
export const SIGNATURE_DISHES = {
  eyebrow: 'CULINARY PREVIEW',
  heading: 'A Taste Worth Remembering.',
  description:
    'Explore a selection of flavours crafted for memorable dining experiences.',
  note: 'Sample culinary showcase — final seasonal menu items to be confirmed.',
  ctaLabel: 'Explore Full Menu',
  items: [
    {
      id: 'sample-curry',
      category: 'Sample — Slow-Simmered',
      name: 'Saffron & Heritage Spice Curry',
      description:
        'Aromatic slow-cooked preparation finished with saffron strands, fresh herbs, and warm artisanal flatbread.',
      image: dish1,
      imageAlt: 'Slow-cooked saffron curry in a hammered copper bowl with artisanal flatbread',
      aspect: 'tall',
    },
    {
      id: 'sample-tandoor',
      category: 'Sample — Charred & Spiced',
      name: 'Artisanal Tandoori Platter',
      description:
        'Delicately marinated and flame-charred selection plated with crisp botanicals and a warm amber reduction.',
      image: dish2,
      imageAlt: 'Charred tandoori spiced skewers plated on matte charcoal ceramic with microgreens',
      aspect: 'standard',
    },
    {
      id: 'sample-biryani',
      category: 'Sample — Earthen Pot',
      name: 'Handi Dum Biryani',
      description:
        'Fragrant aged basmati steamed in a sealed earthen pot with whole spices, served alongside cool spiced raita.',
      image: dish3,
      imageAlt: 'Steaming saffron dum biryani served in an earthen clay handi with brass katori',
      aspect: 'standard',
    },
    {
      id: 'sample-dessert',
      category: 'Sample — Sweet Finale',
      name: 'Saffron Cardamom Milk Cake',
      description:
        'Velvety cardamom-infused delicacy garnished with roasted pistachios, rose petals, and delicate gold leaf.',
      image: dish4,
      imageAlt: 'Saffron cardamom milk cake garnished with pistachios and rose petals on ceramic plate',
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
      image: expFamily,
      imageAlt: 'Warm family dining table set with copper serving bowls and linen napkins',
    },
    {
      id: 'special-celebrations',
      number: '02',
      title: 'Special Celebrations',
      description:
        'Thoughtful candlelit settings and attentive service that honour life’s milestones with quiet grace.',
      image: expCelebration,
      imageAlt: 'Intimate celebratory dinner table with glowing taper candles and floral centerpiece',
    },
    {
      id: 'memorable-gatherings',
      number: '03',
      title: 'Memorable Gatherings',
      description:
        'An inviting evening ambiance where refined architecture and gentle lighting set the tone for connection.',
      image: expGathering,
      imageAlt: 'Refined evening dining room with curved velvet banquettes and warm brass sconces',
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
      image: gallery1,
      alt: 'Warm brass pendant lanterns casting patterned light against carved stone and wood archways',
      caption: 'Architectural Warmth',
      span: 'md:col-span-5 md:row-span-2',
    },
    {
      id: 'gal-2',
      image: gallery2,
      alt: 'Artisanal Indian tasting presentation with seasonal chutneys and crisp accompaniments',
      caption: 'Culinary Craft',
      span: 'md:col-span-4 md:row-span-1',
    },
    {
      id: 'gal-3',
      image: gallery3,
      alt: 'Spiced botanical elixir served in crystal glassware on a dark marble counter',
      caption: 'Botanical Infusions',
      span: 'md:col-span-3 md:row-span-1',
    },
    {
      id: 'gal-4',
      image: expCelebration,
      alt: 'Candlelit dining table with brass holders and deep burgundy florals',
      caption: 'Evening Ambience',
      span: 'md:col-span-4 md:row-span-1',
    },
    {
      id: 'gal-5',
      image: aboutTable,
      alt: 'Handcrafted stoneware and antique brass cutlery on warm dark wood',
      caption: 'Table Details',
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
