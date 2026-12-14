"use client";

import Link from "next/link";
import { atlasTours } from "../atlas-tours";

export default function AtlasMountainsPage() {
  const tours = atlasTours.slice(0, 5);

  return (
    <main>
      <section className="atlas-hero">
        <div className="hero-content">
          <p>DISCOVER MOROCCO</p>
          <h1>Atlas Mountains Morocco</h1>
          <h2>Explore the Beauty of the High Atlas Mountains</h2>
          <p>
            Discover traditional Amazigh villages, beautiful valleys,
            mountain landscapes and authentic local experiences.
          </p>
        </div>
      </section>

      <section className="tours-section">
        <div className="section-heading">
          <p>OUR EXPERIENCES</p>
          <h2>Explore Atlas Mountains Tours</h2>
          <p>
            Discover our selected mountain adventures and choose
            the experience that suits you.
          </p>
        </div>

        <div className="tours-grid">
          {tours.map((tour) => (
            <article className="tour-card" key={tour.slug}>
              <Link
                href={`/atlas-mountains/${tour.slug}`}
                className="tour-image-link"
              >
                <div className="tour-image">
                  <img src={tour.image} alt={tour.title} />
                  <span className="tour-duration">
                    {tour.duration}
                  </span>
                </div>
              </Link>

              <div className="tour-content">
                <p className="tour-location">{tour.location}</p>

                <h3>
                  <Link href={`/atlas-mountains/${tour.slug}`}>
                    {tour.title}
                  </Link>
                </h3>

                <p className="tour-subtitle">{tour.subtitle}</p>

                <p className="tour-description">
                  {tour.description}
                </p>

                <div className="tour-footer">
                  <span>{tour.price}</span>

                  <Link
                    href={`/atlas-mountains/${tour.slug}`}
                    className="view-tour"
                  >
                    View Tour →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <style jsx>{`
        main {
          background: #f8f7f2;
          color: #263b30;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }

        .atlas-hero {
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 70px 20px;
          background:
            linear-gradient(
              rgba(0, 0, 0, 0.45),
              rgba(0, 0, 0, 0.55)
            ),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800")
              center / cover no-repeat;
          color: white;
        }

        .hero-content {
          max-width: 850px;
        }

        .hero-content > p:first-child {
          color: #d7b77a;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .hero-content h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 6vw, 65px);
          margin: 15px 0;
        }

        .hero-content h2 {
          font-size: 22px;
          font-weight: normal;
        }

        .hero-content p:last-child {
          line-height: 1.8;
        }

        .tours-section {
          max-width: 1200px;
          margin: auto;
          padding: 75px 20px;
        }

        .section-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 45px;
        }

        .section-heading > p:first-child {
          color: #b9955b;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .section-heading h2 {
          font-family: Georgia, serif;
          font-size: clamp(28px, 4vw, 40px);
          margin: 12px 0;
        }

        .section-heading p:last-child {
          color: #777;
          line-height: 1.8;
        }

        .tours-grid {
          display: grid;
          grid-template-columns: repeat(
            auto-fit,
            minmax(260px, 1fr)
          );
          gap: 28px;
        }

        .tour-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 22px rgba(0, 0, 0, 0.07);
          transition: transform 0.3s ease;
        }

        .tour-card:hover {
          transform: translateY(-5px);
        }

        .tour-image {
          height: 230px;
          position: relative;
          overflow: hidden;
        }

        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .tour-card:hover .tour-image img {
          transform: scale(1.05);
        }

        .tour-duration {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #b9955b;
          color: white;
          padding: 8px 13px;
          border-radius: 4px;
          font-size: 13px;
        }

        .tour-content {
          padding: 22px;
        }

        .tour-location {
          color: #b9955b;
          font-size: 13px;
          font-weight: bold;
        }

        .tour-content h3 {
          font-family: Georgia, serif;
          font-size: 23px;
          margin: 10px 0;
        }

        .tour-content h3 a {
          color: #263b30;
          text-decoration: none;
        }

        .tour-subtitle {
          color: #555;
          font-weight: bold;
        }

        .tour-description {
          color: #777;
          font-size: 14px;
          line-height: 1.7;
        }

        .tour-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-top: 1px solid #eee;
          padding-top: 18px;
          margin-top: 18px;
        }

        .tour-footer span {
          color: #b9955b;
          font-weight: bold;
        }

        .view-tour {
          background: #263b30;
          color: white;
          text-decoration: none;
          padding: 11px 16px;
          border-radius: 5px;
          font-size: 14px;
        }

        .view-tour:hover {
          background: #b9955b;
        }

        @media (max-width: 600px) {
          .atlas-hero {
            min-height: 380px;
          }

          .tours-section {
            padding: 50px 15px;
          }
        }
      `}</style>
    </main>
  );
}
