
export type Tour = {
  id: string;
  title: string;
  category: string;
  duration: string;
  image: string;
  gallery: string[];
  description: string;
  itinerary: {
    day: string;
    title: string;
    description: string;
  }[];
  included: string[];
  excluded: string[];
  price: string;
};

export const tours: Tour[] = [
  {
    id: "2-days-atlas-trek",
    title: "2 Days Atlas Trek",
    category: "Atlas Mountains Morocco",
    duration: "2 Days",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    gallery: [],
    description: "Discover the beautiful Atlas Mountains, traditional Berber villages and spectacular mountain landscapes.",
    itinerary: [
      {
        day: "Day 1",
        title: "Discover the Atlas Mountains",
        description: "Meet your local guide and explore the mountain trails and Berber villages."
      },
      {
        day: "Day 2",
        title: "Mountain Trekking",
        description: "Enjoy a beautiful mountain walk and discover the local culture."
      }
    ],
    included: ["Local guide", "Accommodation", "Meals mentioned in the itinerary"],
    excluded: ["International flights", "Travel insurance", "Personal expenses"],
    price: "On request"
  },
  {
    id: "2-days-toubkal-trek",
    title: "2 Days Toubkal Trek",
    category: "Trekking Mount Toubkal",
    duration: "2 Days",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    gallery: [],
    description: "Discover Mount Toubkal and enjoy an unforgettable trekking experience in the High Atlas Mountains.",
    itinerary: [
      {
        day: "Day 1",
        title: "Imlil to Toubkal Refuge",
        description: "Trek through the mountain trails towards the Toubkal Refuge."
      },
      {
        day: "Day 2",
        title: "Toubkal Summit and Return",
        description: "Continue towards the summit, then descend to Imlil."
      }
    ],
    included: ["Local mountain guide", "Accommodation at the refuge", "Meals mentioned in the itinerary"],
    excluded: ["Personal equipment", "Travel insurance", "Personal expenses"],
    price: "On request"
  },
  {
    id: "3-days-toubkal-trek",
    title: "3 Days Toubkal Trek",
    category: "Trekking Mount Toubkal",
    duration: "3 Days",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    gallery: [],
    description: "Enjoy a three-day trekking adventure in the High Atlas Mountains and discover Mount Toubkal.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Imlil",
        description: "Meet your guide and prepare for the mountain trek."
      },
      {
        day: "Day 2",
        title: "Trek to Toubkal Refuge",
        description: "Explore the mountain trails and reach the refuge."
      },
      {
        day: "Day 3",
        title: "Summit and Descent",
        description: "Discover the summit area and descend towards Imlil."
      }
    ],
    included: ["Local mountain guide", "Accommodation", "Meals mentioned in the itinerary"],
    excluded: ["Travel insurance", "Personal equipment", "Personal expenses"],
    price: "On request"
  }
];
