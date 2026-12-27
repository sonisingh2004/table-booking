import dishPaneerParatha from '../assets/images/real/dish-paneer-paratha.jpg';
import dishEggMasala from '../assets/images/real/dish-egg-masala.jpg';
import dishHakkaNoodles from '../assets/images/real/dish-hakka-noodles.jpg';
import dish1 from '../assets/images/dish-1.jpg';
import dish2 from '../assets/images/dish-2.jpg';
import dish3 from '../assets/images/dish-3.jpg';
import dish4 from '../assets/images/dish-4.jpg';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';

export const MENU_HERO = {
  eyebrow: 'SHAKTI SWAAD • MULTI-CUISINE RESTAURANT',
  heading: 'A Menu for Every Craving.',
  description:
    'North Indian, Indo-Chinese, Continental, and South Indian flavours served daily at Shakti Heritage Inn, Bapuji Nagar.',
  image: restaurantMain,
  imageAlt: 'Shakti Swaad dining room at Shakti Heritage Inn, Bhubaneswar',
};

export const MENU_CATEGORIES = [
  'All',
  'Breads & Breakfast',
  'Combos & Meals',
  'Main Course',
  'Chinese',
];

// Verified menu items & listed prices from published Swiggy / restaurant listings for Shakti Heritage Inn / Shakti Swaad.
// Live dine-in pricing and seasonal items are subject to confirmation at the restaurant.
export const MENU_ITEMS = [
  {
    id: 'bread-gobi-paratha',
    name: 'Gobi Paratha (1 pc)',
    category: 'Breads & Breakfast',
    description:
      'Whole-wheat flatbread stuffed with spiced grated cauliflower, served warm.',
    price: '₹90',
    isVegetarian: true,
    featured: true,
    image: dish1,
    imageAlt: 'Warm stuffed Indian flatbread served with accompaniments',
  },
  {
    id: 'bread-paneer-paratha',
    name: 'Paneer Paratha (1 pc)',
    category: 'Breads & Breakfast',
    description:
      'Bestseller stuffed flatbread filled with seasoned cottage cheese and fresh herbs.',
    price: '₹150',
    isVegetarian: true,
    featured: true,
    image: dishPaneerParatha,
    imageAlt: 'Golden Paneer Paratha served warm',
  },
  {
    id: 'bread-puri-bhaji',
    name: 'Puri Bhaji',
    category: 'Breads & Breakfast',
    description:
      'Fluffy golden puris paired with comforting spiced potato bhaji.',
    price: '₹150',
    isVegetarian: true,
    featured: true,
    image: dish2,
    imageAlt: 'Traditional Indian breakfast plate with puris and bhaji',
  },
  {
    id: 'combo-jeera-chicken',
    name: 'Jeera Rice & Chicken Curry Combo',
    category: 'Combos & Meals',
    description:
      'Fragrant cumin-tempered basmati rice served with homestyle chicken curry.',
    price: '₹199',
    isVegetarian: false,
    featured: true,
    image: dish3,
    imageAlt: 'Fragrant rice and curry combo presentation',
  },
  {
    id: 'combo-kimma-naan',
    name: 'Chicken Kimma Curry with 1 Butter Naan',
    category: 'Combos & Meals',
    description:
      'Spiced minced chicken curry paired with freshly baked butter naan.',
    price: '₹199',
    isVegetarian: false,
    featured: true,
    image: dish4,
    imageAlt: 'Rich Indian curry paired with warm butter naan',
  },
  {
    id: 'combo-paratha-kassa',
    name: '2 Paratha with Chicken Kassa',
    category: 'Combos & Meals',
    description:
      'Two flaky parathas served alongside rich, slow-cooked regional Chicken Kassa.',
    price: 'As per daily menu',
    isVegetarian: false,
    featured: true,
    image: dishEggMasala,
    imageAlt: 'Indian Egg Masala curry simmered in spiced gravy',
  },
  {
    id: 'main-egg-masala',
    name: 'Egg Masala',
    category: 'Main Course',
    description:
      'Boiled eggs simmered in a rich home-style onion-tomato masala gravy.',
    price: '₹240',
    isVegetarian: false,
    featured: true,
    image: dishEggMasala,
    imageAlt: 'Indian Egg Masala curry simmered in spiced gravy',
  },
  {
    id: 'chinese-noodles-lollipop',
    name: 'Egg Hakka Noodles & Chicken Lollipop',
    category: 'Chinese',
    description:
      'Wok-tossed egg hakka noodles paired with crisp, spiced chicken lollipops.',
    price: '₹249',
    isVegetarian: false,
    featured: true,
    image: dishHakkaNoodles,
    imageAlt: 'Wok-tossed Hakka Noodles presentation',
  },
];

export const FEATURED_SPECIALTIES = [
  {
    id: 'spec-1',
    eyebrow: 'BESTSELLER • BREADS & BREAKFAST',
    name: 'Paneer Paratha (₹150)',
    description:
      'A guest favourite from Shakti Swaad—generously stuffed with seasoned paneer and served warm.',
    image: dishPaneerParatha,
    imageAlt: 'Golden Paneer Paratha',
  },
  {
    id: 'spec-2',
    eyebrow: 'POPULAR COMBO • NORTH INDIAN',
    name: 'Jeera Rice & Chicken Curry (₹199)',
    description:
      'A comforting single-meal pairing of aromatic cumin rice and slow-simmered chicken curry.',
    image: dish3,
    imageAlt: 'Aromatic rice and curry serving',
  },
  {
    id: 'spec-3',
    eyebrow: 'INDO-CHINESE FAVOURITE',
    name: 'Egg Hakka Noodles & Chicken Lollipop (₹249)',
    description:
      'Classic wok-tossed hakka noodles served alongside crisp Indo-Chinese chicken lollipops.',
    image: dishHakkaNoodles,
    imageAlt: 'Wok-tossed Egg Hakka Noodles',
  },
];
