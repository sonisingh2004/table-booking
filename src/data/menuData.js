import dish1 from '../assets/images/dish-1.jpg';
import dish2 from '../assets/images/dish-2.jpg';
import dish3 from '../assets/images/dish-3.jpg';
import dish4 from '../assets/images/dish-4.jpg';
import gallery2 from '../assets/images/gallery-2.jpg';
import gallery3 from '../assets/images/gallery-3.jpg';
import heroInterior from '../assets/images/hero-interior.jpg';

export const MENU_HERO = {
  eyebrow: 'DINING MENU',
  heading: 'A Menu for Every Craving.',
  description:
    'Explore a selection of flavours and discover something to enjoy.',
  image: heroInterior,
  imageAlt: 'Ambient dining room at Shakti Heritage Inn',
};

// Reusable category list — ready to be driven by backend/admin data in later phases
export const MENU_CATEGORIES = [
  'All',
  'Starters',
  'Indian Cuisine',
  'Main Course',
  'Desserts',
  'Beverages',
];

// Sample dine-in menu entries for Phase 2 UI/UX.
// Replace with verified dishes, dietary flags, and prices once confirmed.
export const MENU_ITEMS = [
  {
    id: 'starter-1',
    name: 'Artisanal Tandoori Platter',
    category: 'Starters',
    description:
      'Delicately marinated and flame-charred selection plated with crisp botanicals and warm amber glaze.',
    price: null,
    isVegetarian: false,
    featured: true,
    image: dish2,
    imageAlt: 'Charred tandoori spiced skewers on matte charcoal ceramic',
  },
  {
    id: 'starter-2',
    name: 'Chef’s Tasting Accompaniments',
    category: 'Starters',
    description:
      'Crisp speckled papadum shards served with seasonal house chutneys and spiced bite-sized delicacies.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: gallery2,
    imageAlt: 'Tasting presentation with colorful chutneys and papadum shards',
  },
  {
    id: 'starter-3',
    name: 'Spiced Paneer Tikka (Sample)',
    category: 'Starters',
    description:
      'Soft cottage cheese cubes marinated in yoghurt and gentle roasted spices, finished in the tandoor.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'indian-1',
    name: 'Saffron & Heritage Spice Curry',
    category: 'Indian Cuisine',
    description:
      'Slow-simmered preparation finished with saffron strands, fresh herbs, and warm blistered flatbread.',
    price: null,
    isVegetarian: false,
    featured: true,
    image: dish1,
    imageAlt: 'Slow-cooked saffron curry in a hammered copper bowl',
  },
  {
    id: 'indian-2',
    name: 'Slow-Simmered Black Lentils (Sample)',
    category: 'Indian Cuisine',
    description:
      'Creamy whole lentils simmered gently overnight with aromatics, finished with a touch of butter.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'main-1',
    name: 'Handi Dum Biryani',
    category: 'Main Course',
    description:
      'Fragrant aged basmati steamed in a sealed earthen pot with whole spices, served with cool raita.',
    price: null,
    isVegetarian: false,
    featured: true,
    image: dish3,
    imageAlt: 'Steaming saffron dum biryani in an earthen clay handi pot',
  },
  {
    id: 'main-2',
    name: 'Assorted Tandoori Breads (Sample)',
    category: 'Main Course',
    description:
      'Freshly baked butter naan, garlic naan, and flaky laccha paratha served warm from the clay oven.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'main-3',
    name: 'Seasonal Vegetable Kadai (Sample)',
    category: 'Main Course',
    description:
      'Crisp garden vegetables tossed in a rich tomato-onion reduction with freshly pounded coriander seeds.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'dessert-1',
    name: 'Saffron Cardamom Milk Cake',
    category: 'Desserts',
    description:
      'Velvety cardamom-infused delicacy garnished with roasted pistachios, dried rose petals, and gold leaf.',
    price: null,
    isVegetarian: true,
    featured: true,
    image: dish4,
    imageAlt: 'Saffron cardamom milk cake with pistachios and rose petals',
  },
  {
    id: 'dessert-2',
    name: 'Warm Gulab Jamun (Sample)',
    category: 'Desserts',
    description:
      'Golden milk dumplings steeped in fragrant cardamom and rose-water syrup.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'bev-1',
    name: 'Traditional Masala Chai (Sample)',
    category: 'Beverages',
    description:
      'Freshly brewed Assam tea infused with crushed green cardamom, ginger, and warm milk.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: null,
    imageAlt: null,
  },
  {
    id: 'bev-2',
    name: 'Spiced Rose & Saffron Cooler (Sample)',
    category: 'Beverages',
    description:
      'Refreshing chilled botanical infusion lightly scented with saffron and rose.',
    price: null,
    isVegetarian: true,
    featured: false,
    image: gallery3,
    imageAlt: 'Warm heritage dining table with brass vessels',
  },
];

export const FEATURED_SPECIALTIES = [
  {
    id: 'spec-1',
    eyebrow: 'SAMPLE SPECIALTY 01',
    name: 'Saffron & Heritage Spice Curry',
    description:
      'Prepared slowly to allow whole aromatics to infuse naturally, served in hammered copper alongside blistered artisanal flatbread.',
    image: dish1,
    imageAlt: 'Slow-cooked saffron curry in a hammered copper bowl',
  },
  {
    id: 'spec-2',
    eyebrow: 'SAMPLE SPECIALTY 02',
    name: 'Handi Dum Biryani',
    description:
      'Layered fragrant basmati and whole spices steamed gently in an earthen pot, opened tableside for an unmistakable aroma.',
    image: dish3,
    imageAlt: 'Steaming saffron dum biryani in an earthen clay handi',
  },
  {
    id: 'spec-3',
    eyebrow: 'SAMPLE SPECIALTY 03',
    name: 'Saffron Cardamom Milk Cake',
    description:
      'A delicate, lightly sweetened finale layered with green cardamom, toasted pistachios, and rose petals.',
    image: dish4,
    imageAlt: 'Saffron cardamom milk cake garnished with pistachios and rose petals',
  },
];
