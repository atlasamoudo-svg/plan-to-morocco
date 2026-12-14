"use client";

import Link from "next/link";

const tours = [
  {
    duration: "2 Days",
    title: "2-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    duration: "3 Days",
    title: "3-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    duration: "4 Days",
    title: "4-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    duration: "5 Days",
    title: "5-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  },
  {
    duration: "6 Days",
    title: "6-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function AtlasMountainsPage() {
  return (
    <main className="atlas-page">
      <header className="atlas-hero">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>

        <p className="eyebrow">PLAN TO MOROCCO</p>
        <h1>Atlas Mountains Morocco</h1>
        <p className="hero-description">
          Discover the beauty of the High Atlas Mountains,
          traditional Berber villages and unforgettable trekking experiences.
        </p>
      </header>

      <section className="tours-section">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE THE ATLAS</p>
          <h2>Atlas Mountains Trekking Tours</h2>
          <p>Choose the trekking duration that suits your journey.</p>
        </div>

        <div className="tours-grid">
          {tours.map((tour) => (
            <article className="tour-card" key={tour.duration}>
              <div
                className="tour-image"
                style={{ backgroundImage: `url("${tour.image}")` }}
              >
                <span className="duration">{tour.duration}</span>
              </div>

              <div className="tour-content">
                <h3>{tour.title}</h3>
                <p>
                  Explore mountain landscapes, local villages
                  and the authentic High Atlas.
                </p>

                <a
                  className="tour-button"
                  href={`https://wa.me/212673785934?text=${encodeURIComponent(
                    `Hello, I would like more information about the ${tour.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Tour →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="atlas-footer">
        <h2>Discover Morocco with us</h2>
        <p>Plan your next Atlas Mountains adventure.</p>
        <a href="https://wa.me/212673785934">
          Contact Us on WhatsApp
        </a>
        <p className="copyright">© Plan to Morocco</p>
      </footer>

      <style jsx>{`
        .atlas-page {
          background: #f8f7f2;
          color: #263b30;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }

        .atlas-hero {
          padding: 35px 20px 85px;
          text-align: center;
          background: #263b30;
          color: white;
        }

        .back-link {
          display: block;
          text-align: left;
          max-width: 1100px;
          margin: 0 auto 65px;
          color: #e5c58b;
          text-decoration: none;
        }

        .eyebrow {
          color: #b9955b;
          letter-spacing: 3px;
          font-size: 12px;
          font-weight: bold;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: clamp(36px, 6vw, 62px);
          margin: 18px 0;
        }

        .hero-description {
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.8;
          color: #e6e5dc;
        }

        .tours-section {
          max-width: 1150px;
          margin: auto;
          padding: 75px 20px;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .section-heading h2 {
          font-family: Georgia, serif;
          font-size: clamp(27px, 4vw, 40px);
          margin: 12px 0;
        }

        .section-heading > p:last-child {
          color: #777;
        }

        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 25px;
        }

        .tour-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 22px rgba(0, 0, 0, 0.07);
        }

        .tour-image {
          height: 220px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .duration {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #263b30;
          color: white;
          padding: 9px 14px;
          border-radius: 30px;
          font-size: 13px;
        }

        .tour-content {
          padding: 24px;
        }

        .tour-content h3 {
          font-family: Georgia, serif;
          font-size: 22px;
          margin: 0 0 12px;
        }

        .tour-content p {
          color: #777;
          line-height: 1.7;
          min-height: 55px;
        }

        .tour-button {
          display: inline-block;
          margin-top: 12px;
          padding: 12px 20px;
          background: #263b30;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-size: 14px;
        }

        .tour-button:hover {
          background: #b9955b;
        }

        .atlas-footer {
          background: #263b30;
          color: white;
          text-align: center;
          padding: 55px 20px 25px;
        }

        .atlas-footer h2 {
          font-family: Georgia, serif;
        }

        .atlas-footer p {
          color: #ddd;
        }

        .atlas-footer a {
          display: inline-block;
          margin: 15px 0;
          padding: 13px 22px;
          background: #b9955b;
          color: white;
          border-radius: 5px;
          text-decoration: none;
        }

        .atlas-footer .copyright {
          margin-top: 35px;
          font-size: 12px;
        }
      `}</style>
    </main>
  );
}
