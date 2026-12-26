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

export const GALLERY_HERO = {
  eyebrow: 'VISUAL JOURNAL',
  heading: 'Inside Shakti.',
  description: 'Explore the atmosphere, details and dining moments.',
  image: gallery1,
  imageAlt:
    'Warm brass pendant lanterns casting soft patterned light against dark stone and wood archways',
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
    title: 'Evening Dining Room',
    category: 'Restaurant Interiors',
    image: heroInterior,
    alt: 'Upscale contemporary Indian dining room with dark wood, brass screens, and candlelit tables',
    span: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'g-2',
    title: 'Lanterns & Archways',
    category: 'Restaurant Interiors',
    image: gallery1,
    alt: 'Perforated brass pendant lanterns casting patterned light against carved wood archways',
    span: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'g-3',
    title: 'Saffron Curry & Flatbread',
    category: 'Food & Presentation',
    image: dish1,
    alt: 'Slow-cooked saffron curry in a hammered copper bowl with artisanal flatbread',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-4',
    title: 'Family Table Spread',
    category: 'Dining Experience',
    image: expFamily,
    alt: 'Generous wooden dining table set with copper serving bowls and linen napkins',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-5',
    title: 'Candlelit Celebration',
    category: 'Special Occasions',
    image: expCelebration,
    alt: 'Intimate celebratory dinner table with glowing taper candles and deep burgundy florals',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-6',
    title: 'Charred Tandoori Craft',
    category: 'Food & Presentation',
    image: dish2,
    alt: 'Charred tandoori skewers plated on matte charcoal ceramic with microgreens',
    span: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'g-7',
    title: 'Velvet Banquettes & Sconces',
    category: 'Restaurant Interiors',
    image: expGathering,
    alt: 'Refined evening dining room with curved velvet banquettes and warm brass sconces',
    span: 'md:col-span-7 md:row-span-1',
  },
  {
    id: 'g-8',
    title: 'Tasting Accompaniments',
    category: 'Food & Presentation',
    image: gallery2,
    alt: 'Colorful seasonal chutneys and crisp papadum shards on dark stoneware',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-9',
    title: 'Handi Dum Biryani',
    category: 'Food & Presentation',
    image: dish3,
    alt: 'Steaming saffron dum biryani in an earthen clay handi pot',
    span: 'md:col-span-3 md:row-span-1',
  },
  {
    id: 'g-10',
    title: 'Stoneware & Brass Details',
    category: 'Dining Experience',
    image: aboutTable,
    alt: 'Handcrafted stoneware plates, brass cutlery, and jasmine buds on dark wood',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-11',
    title: 'Heritage Gathering',
    category: 'Special Occasions',
    image: gallery3,
    alt: 'Warmly lit Indian heritage dining table prepared for an evening gathering',
    span: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'g-12',
    title: 'Saffron Cardamom Finale',
    category: 'Food & Presentation',
    image: dish4,
    alt: 'Saffron cardamom milk cake garnished with pistachios and rose petals',
    span: 'md:col-span-4 md:row-span-1',
  },
];
