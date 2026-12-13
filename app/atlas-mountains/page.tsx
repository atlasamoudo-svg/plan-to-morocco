"use client";

import Link from "next/link";

const experiences = [
  {
    title: "Imlil & Berber Villages",
    description:
      "Discover traditional Berber villages, mountain trails and the authentic lifestyle of the High Atlas Mountains.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    duration: "1 Day",
  },
  {
    title: "Atlas Mountains & Waterfalls",
    description:
      "Explore beautiful mountain valleys, scenic landscapes and refreshing waterfalls around the Atlas region.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200&q=85",
    duration: "1 Day",
  },
  {
    title: "Azzaden Valley Trek",
    description:
      "Walk through spectacular mountain scenery, visit traditional villages and experience authentic Amazigh hospitality.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200&q=85",
    duration: "2–3 Days",
  },
  {
    title: "High Atlas Mountain Adventure",
    description:
      "Enjoy an unforgettable journey through mountain passes, green valleys and remote Berber villages.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85",
    duration: "2–4 Days",
  },
];

const faqs = [
  {
    question: "Where are the Atlas Mountains located?",
    answer:
      "The High Atlas Mountains are located in central Morocco, south of Marrakech.",
  },
  {
    question: "Can I visit the Atlas Mountains in one day?",
    answer:
      "Yes. You can enjoy a private day trip from Marrakech to Imlil and nearby Berber villages.",
  },
  {
    question: "Do I need hiking experience?",
    answer:
      "Not necessarily. There are easy walks as well as more challenging mountain treks.",
  },
  {
    question: "What should I bring?",
    answer:
      "Comfortable walking shoes, suitable clothing, sunscreen, water and a small backpack are recommended.",
  },
];

export default function AtlasMountainsPage() {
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
          min-height: 490px;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 80px 20px;
          background:
            linear-gradient(rgba(0, 0, 0, 0.48), rgba(0, 0, 0, 0.58)),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=85")
              center/cover no-repeat;
        }

        .atlas-hero-content {
          max-width: 850px;
          color: white;
        }

        .atlas-hero-content span,
        .atlas-section-heading span {
          color: #e5a84c;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .atlas-hero h1 {
          font-size: clamp(38px, 7vw, 66px);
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

        .atlas-section {
          max-width: 1200px;
          margin: auto;
          padding: 75px 25px;
        }

        .atlas-section-heading {
          text-align: center;
          max-width: 750px;
          margin: 0 auto 40px;
        }

        .atlas-section-heading h2 {
          font-size: clamp(27px, 4vw, 39px);
          margin: 15px 0;
        }

        .atlas-section-heading p {
          color: #777;
          line-height: 1.8;
          font-size: 15px;
        }

        .atlas-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
        }

        .atlas-card {
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 5px 25px rgba(0, 0, 0, 0.09);
          transition: transform 0.3s ease;
        }

        .atlas-card:hover {
          transform: translateY(-6px);
        }

        .atlas-card img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          display: block;
        }

        .atlas-card-content {
          padding: 25px;
        }

        .atlas-duration {
          color: #bd7933;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .atlas-card h3 {
          font-size: 22px;
          margin: 12px 0;
        }

        .atlas-card p {
          color: #777;
          font-size: 14px;
          line-height: 1.8;
          min-height: 75px;
        }

        .atlas-button {
          display: inline-block;
          margin-top: 12px;
          padding: 13px 22px;
          background: #bd7933;
          color: #fff;
          border-radius: 4px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .atlas-button:hover {
          background: #925a22;
        }

        .atlas-about {
          background: #f7f5f1;
        }

        .atlas-about-inner {
          max-width: 1000px;
          margin: auto;
          text-align: center;
          padding: 75px 25px;
        }

        .atlas-about h2 {
          font-size: clamp(27px, 4vw, 38px);
          margin-bottom: 20px;
        }

        .atlas-about p {
          color: #666;
          line-height: 2;
          font-size: 15px;
        }

        .atlas-faq {
          max-width: 850px;
          margin: auto;
          padding: 75px 22px;
        }

        .atlas-faq h2 {
          text-align: center;
          font-size: 34px;
          margin-bottom: 35px;
        }

        .atlas-faq details {
          border-bottom: 1px solid #e5e5e5;
          padding: 20px 5px;
        }

        .atlas-faq summary {
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.6;
        }

        .atlas-faq details p {
          color: #777;
          font-size: 14px;
          line-height: 1.8;
          padding-top: 10px;
        }

        .atlas-contact {
          background: #252525;
          color: white;
          text-align: center;
          padding: 65px 20px;
        }

        .atlas-contact h2 {
          font-size: clamp(26px, 4vw, 38px);
          margin: 0 0 15px;
        }

        .atlas-contact p {
          color: #ddd;
          line-height: 1.8;
          margin-bottom: 25px;
        }

        .atlas-contact a {
          display: inline-block;
          background: #bd7933;
          color: white;
          padding: 14px 27px;
          border-radius: 4px;
          text-decoration: none;
          font-weight: 700;
        }

        @media (max-width: 700px) {
          .atlas-hero {
            min-height: 380px;
          }

          .atlas-cards {
            grid-template-columns: 1fr;
          }

          .atlas-section {
            padding: 55px 17px;
          }

          .atlas-card img {
            height: 230px;
          }

          .atlas-card p {
            min-height: auto;
          }
        }
      `}</style>

      <section className="atlas-hero">
        <div className="atlas-hero-content">
          <span>Discover the High Atlas</span>
          <h1>Atlas Mountains Morocco</h1>
          <p>
            Explore breathtaking mountain landscapes, traditional Berber
            villages and unforgettable adventures in the heart of Morocco.
          </p>
        </div>
      </section>

      <section className="atlas-section">
        <div className="atlas-section-heading">
          <span>Explore Our Experiences</span>
          <h2>Discover the Atlas Mountains</h2>
          <p>
            Choose your next adventure and experience the natural beauty and
            authentic culture of the Moroccan High Atlas.
          </p>
        </div>

        <div className="atlas-cards">
          {experiences.map((experience) => (
            <article className="atlas-card" key={experience.title}>
              <img
                src={experience.image}
                alt={experience.title}
                loading="lazy"
              />
              <div className="atlas-card-content">
                <span className="atlas-duration">
                  {experience.duration}
                </span>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
                <a
                  className="atlas-button"
                  href={`https://wa.me/212673785934?text=${encodeURIComponent(
                    `Hello, I am interested in ${experience.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ASK ABOUT THIS TOUR →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="atlas-about">
        <div className="atlas-about-inner">
          <h2>Experience Authentic Morocco</h2>
          <p>
            The Atlas Mountains offer a unique opportunity to discover
            Morocco beyond the cities. Walk through traditional Amazigh
            villages, enjoy spectacular mountain views and meet local
            communities. Whether you are looking for a relaxing day trip or
            a multi-day trekking adventure, discover the mountains at your
            own pace.
          </p>
        </div>
      </section>

      <section className="atlas-faq">
        <h2>Frequently Asked Questions</h2>

        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>

      <section className="atlas-contact">
        <h2>Ready for Your Atlas Adventure?</h2>
        <p>
          Contact us and let us help you plan your private Atlas Mountains
          experience.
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
