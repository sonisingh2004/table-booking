import exterior from '../assets/images/real/exterior.jpg';
import lobbyLounge from '../assets/images/real/lobby-lounge.jpg';
import restaurantMain from '../assets/images/real/restaurant-main.jpg';
import diningBanquet from '../assets/images/real/dining-banquet.jpg';
import heritageSculpture from '../assets/images/real/heritage-sculpture.jpg';

export const ABOUT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'OUR STORY • BAPUJI NAGAR, BHUBANESWAR',
    heading: 'A Tradition of Hospitality.',
    intro:
      'A 3-star boutique hotel and multi-cuisine dining destination in the heart of Bapuji Nagar, rated 4.6★ across 427 Google reviews.',
    image: exterior,
    imageAlt: 'Shakti Heritage Inn illuminated exterior in Bapuji Nagar, Bhubaneswar',
  },
  introduction: {
    eyebrow: 'WELCOME TO SHAKTI HERITAGE INN',
    heading: 'Where Every Stay & Meal Becomes a Memory.',
    paragraphs: [
      'Situated at Plot No. 2, near Nidan Diagnostic in the Bapuji Nagar / Sishu Bhawan Square area of Bhubaneswar, Shakti Heritage Inn is a 4-story boutique property featuring around 35 well-maintained, air-conditioned rooms and suites.',
      'Conveniently located approximately 1 km from Bhubaneswar Railway Station and 2 km from Biju Patnaik International Airport (BBI), the property pairs restful stays with Shakti Swaad—our in-house multi-cuisine restaurant serving North Indian, Indo-Chinese, Continental, and South Indian favourites daily from 11:00 AM to 10:00 PM.',
    ],
    image: heritageSculpture,
    imageAlt:
      'Carved stone heritage sculpture inside Shakti Heritage Inn, Bhubaneswar',
  },
  philosophy: {
    eyebrow: 'PROPERTY HIGHLIGHTS',
    heading: 'Comfort, Convenience & Care.',
    pillars: [
      {
        id: 'hospitality',
        title: 'Thoughtful Hospitality',
        description:
          '24-hour front desk support, private check-in and check-out (12:00 PM), and attentive travel assistance for business and family guests.',
      },
      {
        id: 'flavours',
        title: 'Shakti Swaad Dining',
        description:
          'On-site multi-cuisine restaurant offering North Indian, Chinese, Continental, and South Indian dishes, including vegetarian and vegan options.',
      },
      {
        id: 'moments',
        title: 'Well-Appointed Stays',
        description:
          'Deluxe, Super Deluxe, Family Rooms, and Suites equipped with air conditioning, free Wi-Fi, flat-screen TVs, work desks, plus terrace and fitness room access.',
      },
    ],
  },
  atmosphere: {
    eyebrow: 'THE SPACE',
    heading: 'An Atmosphere Made for Togetherness.',
    description:
      'From our marble-floored lobby lounge to the warm wooden ceiling of Shakti Swaad and our celebration dining hall, every corner is designed for comfort.',
    wideImage: lobbyLounge,
    wideAlt:
      'Lobby lounge with wood display niches, chandelier, and marble flooring at Shakti Heritage Inn',
    portraitImage: restaurantMain,
    portraitAlt:
      'Shakti Swaad Multi-Cuisine Restaurant dining room at Shakti Heritage Inn',
    secondaryImage: diningBanquet,
    secondaryAlt:
      'Spacious celebration and group dining hall at Shakti Heritage Inn',
  },
};
