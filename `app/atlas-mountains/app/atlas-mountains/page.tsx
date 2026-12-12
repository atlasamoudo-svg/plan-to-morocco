export type Tour = {
  id: string;
  title: string;
  category: string;
  duration: string;
  image: string;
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
    description: "Discover the Atlas Mountains and traditional Berber villages.",
    itinerary: [
      {
        day: "Day 1",
        title: "Discover the Atlas Mountains",
        description: "Explore mountain trails and Berber villages."
      },
      {
        day: "Day 2",
        title: "Mountain Trekking",
        description: "Enjoy beautiful mountain landscapes."
      }
    ],
    included: ["Local guide", "Accommodation", "Meals mentioned in itinerary"],
    excluded: ["International flights", "Travel insurance", "Personal expenses"],
    price: "On request"
  }
];
