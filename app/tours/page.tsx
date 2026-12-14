"use client";

import Link from "next/link";

const tours = [
  {
    title: "Atlas Mountains Morocco",
    description:
      "Discover the beauty of the High Atlas Mountains, traditional Berber villages, breathtaking valleys and authentic Moroccan culture.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=85",
    href: "/atlas-mountains",
    label: "Mountain Adventures",
  },
  {
    title: "Sahara Desert Morocco",
    description:
      "Experience the magic of the Moroccan Sahara with golden dunes, camel rides, desert camps and unforgettable sunsets.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1400&q=85",
    href: "/sahara-desert",
    label: "Desert Experiences",
  },
  {
    title: "Marrakech Day Trips",
    description:
      "Explore beautiful destinations around Marrakech, from waterfalls and valleys to traditional villages and spectacular landscapes.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1400&q=85",
    href: "/marrakech-day-trips",
    label: "Explore Morocco",
  },
  {
    title: "Trekking Mount Toubkal",
    description:
      "Challenge yourself with an unforgettable trekking adventure to Mount Toubkal, the highest peak in North Africa.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1400&q=85",
    href: "/trekking-mount-toubkal",
    label: "Trekking Adventures",
  },
];

export default function ToursPage() {
  return (
    <main className="tours-page">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        .tours-page {
          background: #fff;
          color: #252525;
          min-height: 100vh;
          font-family: Arial, Helvetica, sans-serif;
        }

        .tours-hero {
          min-height: 430px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 90px 20px;
          background:
            linear-gradient(rgba(0, 0, 0, 0.53), rgba(0, 0, 0, 0.53)),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=85")
              center/cover no-repeat;
        }

        .tours-hero-content {
          max-width: 850px;
          color: white;
        }

        .tours-hero-content span {
          color: #edb45b;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
        }

        .tours-hero-content h1 {
          font-size: clamp(40px, 7vw, 68px);
          margin: 20px 0;
          font-weight: 800;
        }

        .tours-hero-content p {
          font-size: 17px;
          line-height: 1.8;
          max-width: 650px;
          margin: auto;
          color: #f1f1f1;
        }

        .tours-intro {
          text-align: center;
          max-width: 750px;
          margin: 0 auto;
          padding: 75px 20px 35px;
        }

        .tours-intro span {
          color: #bd7933;
          font-weight: 700;
          letter-spacing: 3px;
          font-size: 12px;
          text-transform: uppercase;
        }

        .tours-intro h2 {
          font-size: clamp(28px, 4vw, 40px);
          margin: 15px 0;
          color: #252525;
        }

        .tours-intro p {
          color: #777;
          line-height: 1.8;
          font-size: 15px;
        }

        .tours-grid {
          max-width: 1200px;
          margin: 0 auto;
          padding: 30px 25px 90px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
        }

        .tour-card {
          background: white;
          border-radius: 13px;
          overflow: hidden;
          box-shadow: 0 5px 25px rgba(0, 0, 0, 0.09);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .tour-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.14);
        }

        .tour-image {
          display: block;
          height: 290px;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          cursor: pointer;
        }

        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .tour-card:hover .tour-image img {
          transform: scale(1.06);
        }

        .tour-label {
          position: absolute;
          bottom: 18px;
          left: 18px;
          background: #bd7933;
          color: white;
          padding: 9px 14px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .tour-content {
          padding: 25px;
        }

        .tour-content h3 {
          font-size: 24px;
          margin: 0 0 13px;
          color: #292929;
        }

        .tour-content p {
          color: #777;
          font-size: 14px;
          line-height: 1.8;
          min-height: 75px;
          margin-bottom: 22px;
        }

        .tour-link {
          display: inline-block;
          background: #bd7933;
          color: white;
          text-decoration: none;
          padding: 13px 23px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          transition: background 0.3s ease;
        }

        .tour-link:hover {
          background: #925a22;
        }

        .tours-contact {
          background: #242424;
          color: white;
          text-align: center;
          padding: 65px 20px;
        }

        .tours-contact h2 {
          font-size: clamp(26px, 4vw, 38px);
          margin: 0 0 15px;
        }

        .tours-contact p {
          color: #ddd;
          line-height: 1.8;
          margin-bottom: 25px;
        }

        .tours-contact a {
          display: inline-block;
          background: #bd7933;
          color: white;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 4px;
          font-weight: 700;
        }

        @media (max-width: 700px) {
          .tours-hero {
            min-height: 350px;
            padding: 70px 20px;
          }

          .tours-hero-content p {
            font-size: 15px;
          }

          .tours-intro {
            padding-top: 55px;
          }

          .tours-grid {
            grid-template-columns: 1fr;
            padding: 20px 17px 60px;
            gap: 23px;
          }

          .tour-image {
            height: 240px;
          }

          .tour-content h3 {
            font-size: 21px;
          }

          .tour-content p {
            min-height: auto;
          }
        }
      `}</style>

      <section className="tours-hero">
        <div className="tours-hero-content">
          <span>Discover Morocco</span>
          <h1>Explore Our Tours</h1>
          <p>
            Discover Morocco through unforgettable journeys, authentic
            experiences and breathtaking landscapes.
          </p>
        </div>
      </section>

      <section className="tours-intro">
        <span>Our Experiences</span>
        <h2>Discover Your Next Adventure</h2>
        <p>
          From the Atlas Mountains to the Sahara Desert, explore our
          destinations and find the perfect Moroccan experience for your trip.
        </p>
      </section>

      <section className="tours-grid">
        {tours.map((tour) => (
          <article className="tour-card" key={tour.title}>
            <Link
              href={tour.href}
              className="tour-image"
              aria-label={`Explore ${tour.title}`}
            >
              <img src={tour.image} alt={tour.title} loading="lazy" />
              <span className="tour-label">{tour.label}</span>
            </Link>

            <div className="tour-content">
              <h3>{tour.title}</h3>
              <p>{tour.description}</p>
              <Link href={tour.href} className="tour-link">
                EXPLORE TOURS →
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="tours-contact">
        <h2>Ready to Discover Morocco?</h2>
        <p>
          Let us help you plan your next unforgettable Moroccan adventure.
        </p>
        <a
          href="https://wa.me/212673785934"
          target="_blank"
          rel="noopener noreferrer"
        >
          CONTACT US ON WHATSAPP
        </a>
      </section>
    </main>
  );
}
