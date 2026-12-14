export type AtlasTour = {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  location: string;
  price: string;

  groupPricing?: {
    people: string;
    price: string;
  }[];

  image: string;
  gallery: string[];
  description: string;

  itinerary: {
    time: string;
    title: string;
    description: string;
  }[];

  highlights: string[];
  included: string[];
  excluded: string[];
};

export const atlasTours: AtlasTour[] = [
  {
    slug: "imlil-berber-villages",
    title: "Imlil & Berber Villages",
    subtitle: "Discover Traditional Atlas Mountain Life",
    duration: "Full Day",
    location: "Imlil, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400",
    gallery: [],
    description:
      "Discover Imlil, a beautiful mountain village in the High Atlas. Explore traditional Amazigh villages, enjoy spectacular mountain views and experience local hospitality.",
    itinerary: [
      {
        time: "Morning",
        title: "Departure from Marrakech",
        description:
          "Travel through the beautiful landscapes of the High Atlas.",
      },
      {
        time: "Morning",
        title: "Explore Imlil",
        description:
          "Discover Imlil village and meet your local mountain guide.",
      },
      {
        time: "Afternoon",
        title: "Berber Villages Walk",
        description:
          "Walk through traditional villages and enjoy panoramic mountain views.",
      },
      {
        time: "Afternoon",
        title: "Traditional Lunch",
        description:
          "Enjoy a Moroccan lunch with local hospitality.",
      },
      {
        time: "Evening",
        title: "Return to Marrakech",
        description: "Drive back to Marrakech.",
      },
    ],
    highlights: [
      "Discover Imlil village",
      "Explore traditional Amazigh villages",
      "Enjoy High Atlas mountain views",
      "Experience local culture and hospitality",
    ],
    included: [
      "Local mountain guide",
      "Traditional lunch (if selected)",
      "Private transport (if selected)",
    ],
    excluded: ["Personal expenses", "Drinks", "Tips"],
  },

  {
    slug: "imnan-valley-imlil",
    title: "Imnan Valley & Imlil",
    subtitle: "A Journey Through Authentic Mountain Valleys",
    duration: "2 Days",
    location: "Imnan Valley, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1400",
    gallery: [],
    description:
      "Explore the beautiful Imnan Valley and Imlil through traditional villages, green valleys and spectacular mountain landscapes.",
    itinerary: [
      {
        time: "Day 1",
        title: "Imlil and Mountain Villages",
        description:
          "Discover Imlil and walk through surrounding Amazigh villages.",
      },
      {
        time: "Day 1",
        title: "Mountain Guesthouse",
        description:
          "Enjoy dinner and overnight accommodation in a local guesthouse.",
      },
      {
        time: "Day 2",
        title: "Discover Imnan Valley",
        description:
          "Explore the valley, its villages and mountain scenery.",
      },
      {
        time: "Day 2",
        title: "Return",
        description:
          "Finish the experience and return to Marrakech.",
      },
    ],
    highlights: [
      "Explore Imlil and Imnan Valley",
      "Discover traditional villages",
      "Enjoy mountain scenery",
      "Experience Amazigh hospitality",
    ],
    included: [
      "Local mountain guide",
      "Guesthouse accommodation",
      "Meals during the trek",
    ],
    excluded: [
      "Personal expenses",
      "Drinks outside included meals",
      "Tips",
    ],
  },

  {
    slug: "azzaden-valley",
    title: "Azzaden Valley Trek",
    subtitle: "Explore the Hidden Side of the Atlas",
    duration: "3 Days",
    location: "Azzaden Valley, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1400",
    gallery: [],
    description:
      "Discover the spectacular Azzaden Valley, traditional mountain villages and beautiful landscapes around Tizi Mzik, Tizi Oussem and Tamsoult.",
    itinerary: [
      {
        time: "Day 1",
        title: "Imlil to Tizi Oussem",
        description:
          "Walk via Tizi Mzik pass and discover the Azzaden Valley.",
      },
      {
        time: "Day 2",
        title: "Tamsoult Exploration",
        description:
          "Explore the mountain surroundings and traditional villages.",
      },
      {
        time: "Day 3",
        title: "Return to Imlil",
        description:
          "Enjoy the mountain trail back towards Imlil.",
      },
    ],
    highlights: [
      "Cross Tizi Mzik pass",
      "Discover Tizi Oussem",
      "Explore Tamsoult",
      "Enjoy spectacular valley landscapes",
    ],
    included: [
      "Local mountain guide",
      "Accommodation",
      "Meals during the trek",
    ],
    excluded: ["Personal expenses", "Tips", "Drinks"],
  },

  {
    slug: "ouirgane-tizian",
    title: "Ouirgane & Tizian",
    subtitle: "Nature, Villages & Local Culture",
    duration: "2 Days",
    location: "Ouirgane, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
    gallery: [],
    description:
      "Discover the peaceful landscapes around Ouirgane and Tizian, walk through traditional villages and experience authentic mountain life.",
    itinerary: [
      {
        time: "Day 1",
        title: "Discover Ouirgane",
        description:
          "Explore the area and its beautiful mountain scenery.",
      },
      {
        time: "Day 1",
        title: "Village Walk",
        description:
          "Discover traditional villages and local culture.",
      },
      {
        time: "Day 2",
        title: "Tizian Exploration",
        description:
          "Enjoy mountain trails and discover the surrounding countryside.",
      },
      {
        time: "Day 2",
        title: "Return",
        description: "Finish the experience and return.",
      },
    ],
    highlights: [
      "Discover Ouirgane",
      "Explore Tizian village",
      "Walk through mountain landscapes",
      "Experience local hospitality",
    ],
    included: [
      "Local guide",
      "Accommodation",
      "Meals during the trip",
    ],
    excluded: ["Personal expenses", "Tips", "Drinks"],
  },

  {
    slug: "megdaz-villages",
    title: "Megdaz & Traditional Villages",
    subtitle: "Discover Morocco's Hidden Mountain Heritage",
    duration: "3 Days",
    location: "Megdaz, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400",
    gallery: [],
    description:
      "Discover Megdaz, a remarkable Amazigh village known for its traditional architecture, mountain scenery and authentic village life.",
    itinerary: [
      {
        time: "Day 1",
        title: "Journey to the High Atlas",
        description:
          "Travel towards the mountain villages and enjoy scenic landscapes.",
      },
      {
        time: "Day 2",
        title: "Discover Megdaz",
        description:
          "Explore Megdaz and discover its traditional architecture and culture.",
      },
      {
        time: "Day 3",
        title: "Village Exploration and Return",
        description:
          "Enjoy the surrounding villages before returning.",
      },
    ],
    highlights: [
      "Visit Megdaz village",
      "Discover traditional Amazigh architecture",
      "Meet local communities",
      "Explore High Atlas landscapes",
    ],
    included: [
      "Local guide",
      "Accommodation",
      "Meals during the trip",
    ],
    excluded: ["Personal expenses", "Tips", "Drinks"],
  },

  {
    slug: "atlas-mountain-biking",
    title: "Atlas Mountain Biking",
    subtitle: "Ride Through the High Atlas",
    duration: "Half Day / Full Day",
    location: "Imlil, High Atlas",
    price: "On Request",
    image: "https://images.unsplash.com/photo-1544191696-15693072b5a5?w=1400",
    gallery: [],
    description:
      "Enjoy a mountain biking adventure around Imlil, riding through traditional villages and beautiful mountain trails towards Tizi Tamatert.",
    itinerary: [
      {
        time: "Morning",
        title: "Meet in Imlil",
        description:
          "Meet your local guide and prepare your mountain bike.",
      },
      {
        time: "Morning",
        title: "Ride to Tizi Tamatert",
        description:
          "Cycle through mountain trails and enjoy panoramic views.",
      },
      {
        time: "Afternoon",
        title: "Village Experience",
        description:
          "Discover the surroundings and enjoy a break in Tamatert.",
      },
      {
        time: "Afternoon",
        title: "Return to Imlil",
        description: "Finish your biking adventure.",
      },
    ],
    highlights: [
      "Mountain biking around Imlil",
      "Ride towards Tizi Tamatert",
      "Discover traditional villages",
      "Enjoy panoramic mountain views",
    ],
    included: [
      "Mountain bike",
      "Helmet",
      "Local biking guide",
    ],
    excluded: [
      "Personal expenses",
      "Tips",
      "Extra services",
    ],
  },
];

export function getAtlasTour(slug: string) {
  return atlasTours.find((tour) => tour.slug === slug);
}
