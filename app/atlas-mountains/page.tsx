"use client";

import Link from "next/link";

const tours = [
  {
    duration: "2 Days",
    title: "2-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    slug: "imnan-valley-imlil",
  },
  {
    duration: "3 Days",
    title: "3-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    slug: "azzaden-valley",
  },
  {
    duration: "4 Days",
    title: "4-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    slug: "ouirgane-tizian",
  },
  {
    duration: "5 Days",
    title: "5-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    slug: "megdaz-villages",
  },
  {
    duration: "6 Days",
    title: "6-Day Atlas Mountains Trek",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85",
    slug: "imlil-berber-villages",
  },
];

export default function AtlasMountainsPage() {
  return (
    <main className="atlas-page">
      <header className="atlas-hero">
        <div className="atlas-hero-content">
          <span className="atlas-label">MOROCCO • HIGH ATLAS</span>
          <h1>Discover the Atlas Mountains</h1>
          <p className="hero-description">
            Explore breathtaking mountain landscapes, traditional Berber
            villages and unforgettable adventures in the heart of Morocco.
          </p>
          <a
            className="hero-whatsapp"
            href="https://wa.me/212673785934?text=Hello%2C%20I%20would%20like%20to%20plan%20an%20Atlas%20Mountains%20trip."
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with us on WhatsApp <span>→</span>
          </a>
        </div>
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
              <Link
                href={`/atlas-mountains/${tour.slug}`}
                className="tour-image-link"
                aria-label={`View ${tour.title}`}
              >
                <div
                  className="tour-image"
                  style={{ backgroundImage: `url("${tour.image}")` }}
                >
                  <span className="duration">{tour.duration}</span>
                </div>
              </Link>

              <div className="tour-content">
                <h3>{tour.title}</h3>
                <p>
                  Explore mountain landscapes, local villages
                  and the authentic High Atlas.
                </p>
                <Link
                  className="tour-button"
                  href={`/atlas-mountains/${tour.slug}`}
                >
                  View Tour →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <style jsx>{`
        .atlas-page {
          background: #f8f7f2;
          color: #263b30;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }

        .atlas-hero {
          min-height: 590px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 90px 20px;
          text-align: center;
          background:
            linear-gradient(rgba(10, 30, 22, 0.48), rgba(10, 30, 22, 0.58)),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90")
              center / cover no-repeat;
          color: white;
        }

        .atlas-hero-content {
          max-width: 850px;
          margin: 0 auto;
        }

        .atlas-label {
          display: inline-block;
          color: #e5c58b;
          letter-spacing: 3px;
          font-size: 12px;
          font-weight: bold;
          margin-bottom: 18px;
        }

        .atlas-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 6vw, 70px);
          line-height: 1.1;
          margin: 0 0 22px;
          color: white;
        }

        .hero-description {
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.8;
          color: #f0f0ed;
          font-size: 17px;
        }

        .hero-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          margin-top: 30px;
          padding: 15px 23px;
          background: #20a65a;
          color: white;
          border-radius: 5px;
          text-decoration: none;
          font-weight: bold;
          transition: 0.2s;
        }

        .hero-whatsapp:hover {
          background: #168348;
          transform: translateY(-2px);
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

        .eyebrow {
          color: #b9955b;
          letter-spacing: 3px;
          font-size: 12px;
          font-weight: bold;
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

        .tour-image-link {
          display: block;
          text-decoration: none;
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

        @media (max-width: 650px) {
          .atlas-hero {
            min-height: 540px;
            padding: 70px 22px;
          }

          .hero-description {
            font-size: 15px;
          }
        }
      `}</style>
    </main>
  );
}
