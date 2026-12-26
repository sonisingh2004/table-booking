import aboutTable from '../assets/images/about-table.jpg';
import expFamily from '../assets/images/exp-family.jpg';
import expCelebration from '../assets/images/exp-celebration.jpg';
import expGathering from '../assets/images/exp-gathering.jpg';
import heroInterior from '../assets/images/hero-interior.jpg';

export const ABOUT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'OUR STORY',
    heading: 'A Tradition of Hospitality.',
    intro:
      'Discover a dining space in Bhubaneswar shaped around warmth, unhurried conversation, and memorable meals.',
    image: heroInterior,
    imageAlt: 'Warmly lit contemporary dining room at Shakti Heritage Inn',
  },
  introduction: {
    eyebrow: 'WELCOME TO SHAKTI',
    heading: 'Where Every Meal Becomes a Memory.',
    paragraphs: [
      'At Shakti Heritage Inn, we believe that a great meal is defined as much by the feeling around the table as by the dishes placed upon it.',
      'Designed as a welcoming sanctuary in Bhubaneswar, our dining room brings together contemporary comfort and timeless Indian hospitality—an inviting setting for quiet dinners, family gatherings, and meaningful celebrations.',
    ],
    image: aboutTable,
    imageAlt:
      'Handcrafted stoneware, brass cutlery, and warm candlelight on a dark wood dining table',
  },
  philosophy: {
    eyebrow: 'OUR APPROACH',
    heading: 'Guided by Three Simple Principles.',
    pillars: [
      {
        id: 'hospitality',
        title: 'Thoughtful Hospitality',
        description:
          'Attentive, unhurried service that makes every guest feel genuinely welcomed from arrival to the final course.',
      },
      {
        id: 'flavours',
        title: 'Flavours to Enjoy',
        description:
          'A curated dining menu crafted to bring comfort, balance, and satisfaction to every palate at the table.',
      },
      {
        id: 'moments',
        title: 'Moments Together',
        description:
          'An atmosphere intentionally paced for conversation, connection, and unhurried time with the people who matter.',
      },
    ],
  },
  atmosphere: {
    eyebrow: 'THE SPACE',
    heading: 'An Atmosphere Made for Togetherness.',
    description:
      'Soft ambient lighting, warm textures, and thoughtfully arranged seating create a calm backdrop for every dining occasion.',
    wideImage: expGathering,
    wideAlt:
      'Refined evening dining room with velvet banquettes and warm brass sconces',
    portraitImage: expCelebration,
    portraitAlt:
      'Intimate candlelit table setting with fresh florals and crystal glassware',
    secondaryImage: expFamily,
    secondaryAlt:
      'Warm family dining table with copper serving bowls and linen napkins',
  },
};
