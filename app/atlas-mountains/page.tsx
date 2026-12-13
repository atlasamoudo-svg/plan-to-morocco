
"use client";

import { useState } from "react";

const whatsapp = "https://wa.me/212673785934";

const tours = [
  {
    title: "Imlil & Berber Villages",
    duration: "1 Day",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    description:
      "Discover Imlil, a beautiful mountain village in the High Atlas. Explore traditional Amazigh villages, enjoy mountain views and experience local hospitality.",
    itinerary: [
      "Departure from Marrakech towards the High Atlas Mountains.",
      "Scenic drive through mountain landscapes and traditional villages.",
      "Arrival in Imlil and meet your local mountain guide.",
      "Explore nearby Berber villages and mountain paths.",
      "Enjoy a traditional Moroccan lunch.",
      "Return to Marrakech.",
    ],
    included: [
      "Private transportation from Marrakech",
      "Hotel or riad pickup in Marrakech",
      "Local mountain guide",
      "Traditional lunch",
    ],
    excluded: [
      "Personal expenses",
      "Drinks",
      "Travel insurance",
      "Tips",
    ],
  },
  {
    title: "Talamrout Summit Day Hike",
    duration: "1 Day",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85",
    description:
      "Enjoy a beautiful mountain hike from Imlil towards Talamrout, passing Tizi n'Tamatert and enjoying spectacular views of the High Atlas.",
    itinerary: [
      "Departure from Marrakech to Imlil.",
      "Meet your local mountain guide.",
      "Start hiking towards Tizi n'Tamatert (2,280 m).",
      "Continue towards Talamrout summit (2,700 m).",
      "Enjoy panoramic mountain views.",
      "Return towards Tamatert for a traditional Berber lunch.",
      "Return to Marrakech.",
    ],
    included: [
      "Private transportation from Marrakech",
      "Local mountain guide",
      "Traditional Berber lunch",
    ],
    excluded: [
      "Personal expenses",
      "Drinks",
      "Travel insurance",
      "Tips",
    ],
  },
  {
    title: "Azzaden Valley Trek",
    duration: "2–3 Days",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200&q=85",
    description:
      "Explore the beautiful Azzaden Valley, traditional mountain villages and spectacular High Atlas scenery.",
    itinerary: [
      "Day 1: Travel to Imlil and hike towards Tizi Mzik and Azzaden Valley.",
      "Day 2: Explore mountain villages and enjoy the valley landscapes.",
      "Day 3: Return to Imlil and drive back to Marrakech, depending on the selected itinerary.",
    ],
    included: [
      "Local mountain guide",
      "Accommodation during the trek",
      "Meals during the trek",
      "Transportation from Marrakech when selected",
    ],
    excluded: [
      "Personal expenses",
      "Travel insurance",
      "Tips",
      "Drinks outside included meals",
    ],
  },
  {
    title: "Imnan Valley & Imlil Trek",
    duration: "2 Days",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85",
    description:
      "Discover the peaceful Imnan Valley, remote Berber villages and beautiful mountain trails around Imlil.",
    itinerary: [
      "Day 1: Travel from Marrakech to Imlil and start the mountain trek.",
      "Explore traditional villages and mountain paths.",
      "Enjoy dinner and overnight accommodation.",
      "Day 2: Continue through the valley and return to Imlil.",
      "Drive back to Marrakech.",
    ],
    included: [
      "Local mountain guide",
      "Accommodation",
      "Meals during the trek",
    ],
    excluded: [
      "Personal expenses",
      "Travel insurance",
      "Tips",
      "Drinks",
    ],
  },
  {
    title: "M'Goun & Ait Bouguemez Adventure",
    duration: "Multi-Day",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85",
    description:
      "Explore the beautiful Happy Valley of Ait Bouguemez and discover the landscapes and culture of the central High Atlas.",
    itinerary: [
      "Travel from Marrakech towards Ait Bouguemez.",
      "Discover traditional villages and mountain landscapes.",
      "Enjoy guided walks and local hospitality.",
      "Explore the region according to your selected itinerary.",
    ],
    included: [
      "Local guiding services",
      "Accommodation according to itinerary",
      "Meals according to itinerary",
    ],
    excluded: [
      "Personal expenses",
      "Travel insurance",
      "Tips",
      "Optional activities",
    ],
  },
];

const faqs = [
  {
    q: "Where are the Atlas Mountains?",
    a: "The High Atlas Mountains are located in central Morocco, south of Marrakech.",
  },
  {
    q: "Can beginners join Atlas Mountains hikes?",
    a: "Yes. There are easy walks and more challenging treks. The route can be selected according to your experience and fitness.",
  },
  {
    q: "What should I bring?",
    a: "Comfortable hiking shoes, suitable clothing, sunscreen, water and a small backpack are recommended.",
  },
  {
    q: "Are the tours private?",
    a: "We can organize private experiences. Contact us to discuss your preferred date and itinerary.",
  },
  {
    q: "Can the itinerary change?",
    a: "Yes. Routes and activities may change depending on weather, mountain conditions and local circumstances.",
  },
];

export default function AtlasMountainsPage() {
  const [openTour, setOpenTour] = useState<number | null>(0);

  return (
    <main className="atlas-page">
      <style jsx global>{`
        .atlas-page {
          color: #292929;
          background: #fff;
          min-height: 100vh;
          font-family: Arial, Helvetica, sans-serif;
        }

        .atlas-hero {
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 80px 20px;
          background:
            linear-gradient(rgba(0, 0, 0, .48), rgba(0, 0, 0, .58)),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=85")
            center/cover no-repeat;
        }

        .atlas-hero-content {
          max-width: 850px;
          color: white;
        }

        .atlas-hero-content span {
          color: #e8b45f;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 4px;
        }

        .atlas-hero h1 {
          font-size: clamp(38px, 7vw, 65px);
          margin: 20px 0;
          font-weight: 800;
        }

        .atlas-hero p {
          max-width: 680px;
          margin: auto;
          font-size: 16px;
          line-height: 1.9;
          color: #eee;
        }

        .atlas-heading {
          text-align: center;
          max-width: 750px;
          margin: auto;
          padding: 70px 20px 35px;
        }

        .atlas-heading span {
          color: #bd7933;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .atlas-heading h2 {
          font-size: clamp(28px, 4vw, 39px);
          margin: 15px 0;
        }

        .atlas-heading p {
          color: #777;
          line-height: 1.8;
        }

        .atlas-list {
          max-width: 1100px;
          margin: auto;
          padding: 20px 22px 80px;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .atlas-tour {
          border-radius: 12px;
          overflow: hidden;
          background: white;
          box-shadow: 0 5px 25px rgba(0, 0, 0, .09);
        }

        .atlas-tour-image {
          height: 300px;
          overflow: hidden;
        }

        .atlas-tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .atlas-tour-body {
          padding: 25px;
        }

        .atlas-tour-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .atlas-tour-top span {
          color: #bd7933;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .atlas-tour h3 {
          font-size: 25px;
          margin: 12px 0;
        }

        .atlas-tour-description {
          color: #777;
          font-size: 14px;
          line-height: 1.9;
        }

        .atlas-tour-toggle {
          margin-top: 18px;
          border: 0;
          background: #bd7933;
          color: white;
          padding: 13px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 700;
          font-size: 12px;
        }

        .atlas-tour-details {
          background: #f8f6f2;
          padding: 25px;
          margin-top: 22px;
          border-radius: 8px;
        }

        .atlas-tour-details h4 {
          font-size: 17px;
          margin: 22px 0 12px;
          color: #292929;
        }

        .atlas-tour-details h4:first-child {
          margin-top: 0;
        }

        .atlas-tour-details ul {
          padding-left: 20px;
          margin: 0;
        }

        .atlas-tour-details li {
          color: #666;
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 5px;
        }

        .atlas-book {
          display: inline-block;
          margin-top: 25px;
          background: #bd7933;
          color: white;
          text-decoration: none;
          padding: 14px 25px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
        }

        .atlas-about {
          background: #f7f5f1;
          text-align: center;
          padding: 75px 22px;
        }

        .atlas-about h2 {
          font-size: 32px;
        }

        .atlas-about p {
          max-width: 850px;
          margin: auto;
          color: #666;
          line-height: 2;
        }

        .atlas-faq {
          max-width: 850px;
          margin: auto;
          padding: 75px 22px;
        }

        .atlas-faq h2 {
          text-align: center;
          font-size: 32px;
          margin-bottom: 30px;
        }

        .atlas-faq details {
          border-bottom: 1px solid #e5e5e5;
          padding: 20px 5px;
        }

        .atlas-faq summary {
          cursor: pointer;
          font-weight: 700;
          line-height: 1.6;
        }

        .atlas-faq details p {
          color: #777;
          line-height: 1.8;
          font-size: 14px;
        }

        .atlas-contact {
          background: #252525;
          color: white;
          text-align: center;
          padding: 65px 20px;
        }

        .atlas-contact h2 {
          font-size: clamp(27px, 4vw, 38px);
        }

        .atlas-contact p {
          color: #ddd;
          line-height: 1.8;
        }

        .atlas-contact a {
          display: inline-block;
          margin-top: 18px;
          background: #bd7933;
          color: white;
          padding: 14px 26px;
          border-radius: 4px;
          text-decoration: none;
          font-weight: 700;
        }

        @media(max-width: 650px) {
          .atlas-hero {
            min-height: 370px;
          }

          .atlas-tour-image {
            height: 225px;
          }

          .atlas-tour-body {
            padding: 20px;
          }

          .atlas-tour h3 {
            font-size: 21px;
          }

          .atlas-list {
            padding-left: 15px;
            padding-right: 15px;
          }
        }
      `}</style>

      <section className="atlas-hero">
        <div className="atlas-hero-content">
          <span>PLAN TO MOROCCO</span>
          <h1>Atlas Mountains Morocco</h1>
          <p>
            Discover the beauty of the High Atlas Mountains, traditional
            Amazigh villages, spectacular valleys and unforgettable hiking
            experiences.
          </p>
        </div>
      </section>

      <section className="atlas-heading">
        <span>OUR ATLAS EXPERIENCES</span>
        <h2>Explore Our Mountain Tours</h2>
        <p>
          Choose your favourite experience. Open each tour to discover its
          itinerary, included services and booking information.
        </p>
      </section>

      <section className="atlas-list">
        {tours.map((tour, index) => (
          <article className="atlas-tour" key={tour.title}>
            <div className="atlas-tour-image">
              <img src={tour.image} alt={tour.title} loading="lazy" />
            </div>

            <div className="atlas-tour-body">
              <div className="atlas-tour-top">
                <span>ATLAS MOUNTAINS EXPERIENCE</span>
                <span>{tour.duration}</span>
              </div>

              <h3>{tour.title}</h3>
              <p className="atlas-tour-description">
                {tour.description}
              </p>

              <button
                className="atlas-tour-toggle"
                onClick={() =>
                  setOpenTour(openTour === index ? null : index)
                }
              >
                {openTour === index
                  ? "HIDE DETAILS −"
                  : "VIEW FULL DETAILS +"}
              </button>

              {openTour === index && (
                <div className="atlas-tour-details">
                  <h4>Tour Itinerary</h4>
                  <ul>
                    {tour.itinerary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4>What's Included</h4>
                  <ul>
                    {tour.included.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>

                  <h4>What's Not Included</h4>
                  <ul>
                    {tour.excluded.map((item) => (
                      <li key={item}>✕ {item}</li>
                    ))}
                  </ul>

                  <a
                    className="atlas-book"
                    href={`${whatsapp}?text=${encodeURIComponent(
                      `Hello, I am interested in ${tour.title}. Please send me more information and prices.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    BOOK THIS TOUR →
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="atlas-about">
        <h2>Discover Authentic Mountain Life</h2>
        <p>
          Experience the High Atlas Mountains through traditional villages,
          beautiful walking trails and local hospitality. Our mountain
          experiences can be adapted according to your interests, travel
          dates and number of participants. Routes may change depending on
          weather and mountain conditions.
        </p>
      </section>

      <section className="atlas-faq">
        <h2>Frequently Asked Questions</h2>

        {faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="atlas-contact">
        <h2>Ready for Your Atlas Adventure?</h2>
        <p>
          Contact us to plan your private Atlas Mountains experience.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          CONTACT US ON WHATSAPP
        </a>
      </section>
    </main>
  );
}
