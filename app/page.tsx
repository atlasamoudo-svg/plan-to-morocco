"use client";
import Link from "next/link";

const whatsapp = "https://wa.me/212673785934";

const tours = [
  {
    title: "Atlas Mountains Morocco",
    description:
      "Discover Berber villages, mountain landscapes and authentic local experiences.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    id: "atlas",
  },
  {
    title: "Sahara Desert Morocco",
    description:
      "Explore the golden dunes, desert camps and unforgettable Sahara sunsets.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900",
    id: "sahara",
  },
  {
    title: "Marrakech Day Trips",
    description:
      "Discover beautiful destinations and hidden places around Marrakech.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=900",
    id: "marrakech",
  },
  {
    title: "Trekking Mount Toubkal",
    description:
      "Experience mountain trekking and discover the beauty of the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900",
    id: "toubkal",
  },
];

const reviews = [
  "A wonderful experience discovering Morocco!",
  "Beautiful landscapes and friendly hospitality.",
  "An unforgettable adventure in the Atlas Mountains.",
  "Excellent organization and a great experience.",
  "Marrakech was amazing. We loved every moment!",
  "A fantastic way to discover authentic Morocco.",
];

const faqs = [
  {
    question: "Are your tours private?",
    answer:
      "We focus on private and personalized travel experiences. Contact us to discuss your preferred arrangements.",
  },
  {
    question: "How can I book a tour?",
    answer:
      "Send us a message on WhatsApp using the ASK HASSAN button. We will help you plan your trip.",
  },
  {
    question: "Can I customize my trip?",
    answer:
      "Yes. You can contact us to discuss your interests, travel dates and preferred itinerary.",
  },
  {
    question: "Is transportation included?",
    answer:
      "Transportation depends on the selected tour. Please check the tour details before booking.",
  },
  {
    question: "What should I bring?",
    answer:
      "We recommend comfortable clothes, suitable walking shoes, sunscreen and a reusable water bottle.",
  },
  {
    question: "Do you offer airport transfers?",
    answer:
      "Contact us on WhatsApp to ask about airport transfers, availability and prices.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="logo">
          PLAN <span>TO MOROCCO</span>
        </Link>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#tours">Tours</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About Us</a>
          <a href="#team">Our Team</a>
          <a href="#blog">Blog</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-button" href={whatsapp} target="_blank" rel="noreferrer">
          ASK HASSAN
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO MOROCCO</span>
          <h1>Discover Morocco Your Way</h1>
          <p>
            Explore the magic of Morocco through private journeys,
            beautiful landscapes and authentic local experiences.
          </p>
          <div className="hero-buttons">
            <a href="#tours" className="primary-button">
              EXPLORE OUR TOURS
            </a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="outline-button">
              ASK HASSAN
            </a>
          </div>
        </div>
        <a href="#tours" className="scroll-link">DISCOVER MORE ↓</a>
      </section>

      <section className="intro section-padding">
        <span className="eyebrow">PLAN YOUR JOURNEY</span>
        <h2>Experience the Best of Morocco</h2>
        <p>
          From the vibrant streets of Marrakech to the peaceful Atlas
          Mountains and the golden Sahara Desert, discover Morocco
          with experiences designed around your journey.
        </p>
      </section>

      <section className="tours-section section-padding" id="tours">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE MOROCCO</span>
          <h2>Our Travel Experiences</h2>
          <p>Choose your next adventure in Morocco.</p>
        </div>

        <div className="tour-grid">
          {tours.map((tour) => (
            <article className="tour-card" id={tour.id} key={tour.id}>
              <div
                className="tour-image"
                style={{ backgroundImage: `url("${tour.image}")` }}
              />
              <div className="tour-card-content">
                <h3>{tour.title}</h3>
                <p>{tour.description}</p>
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  PLAN YOUR TRIP →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section-padding" id="about">
        <div className="about-image" />
        <div className="about-content">
          <span className="eyebrow">ABOUT PLAN TO MOROCCO</span>
          <h2>Your Journey, Our Passion</h2>
          <p>
            Plan to Morocco is dedicated to helping travelers discover
            the beauty, culture and landscapes of Morocco.
          </p>
          <p>
            From mountain adventures to desert journeys and day trips
            from Marrakech, we help you plan experiences that match
            your interests.
          </p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button">
            ASK HASSAN
          </a>
        </div>
      </section>

      <section className="why-section section-padding">
        <div className="section-heading">
          <span className="eyebrow">WHY TRAVEL WITH US</span>
          <h2>Discover Morocco with Confidence</h2>
        </div>
        <div className="features-grid">
          <article>
            <span>✦</span>
            <h3>Personalized Trips</h3>
            <p>Travel plans adapted to your interests and preferences.</p>
          </article>
          <article>
            <span>◆</span>
            <h3>Local Experiences</h3>
            <p>Discover Moroccan culture, landscapes and traditions.</p>
          </article>
          <article>
            <span>♥</span>
            <h3>Personal Assistance</h3>
            <p>Get help planning your journey and organizing your trip.</p>
          </article>
          <article>
            <span>✧</span>
            <h3>Flexible Planning</h3>
            <p>Discuss your dates, itinerary and travel preferences with us.</p>
          </article>
        </div>
      </section>

      <section className="destinations-section section-padding" id="destinations">
        <div className="section-heading">
          <span className="eyebrow">PLACES TO DISCOVER</span>
          <h2>Explore Morocco</h2>
          <p>Discover some of Morocco's most beautiful regions.</p>
        </div>
        <div className="destination-grid">
          <div className="destination-card destination-marrakech">
            <h3>Marrakech</h3>
          </div>
          <div className="destination-card destination-atlas">
            <h3>Atlas Mountains</h3>
          </div>
          <div className="destination-card destination-sahara">
            <h3>Sahara Desert</h3>
          </div>
        </div>
      </section>

      <section className="team-section section-padding" id="team">
        <div className="section-heading">
          <span className="eyebrow">THE PEOPLE BEHIND YOUR JOURNEY</span>
          <h2>Our Team</h2>
          <p>
            A dedicated team helping you discover Morocco through
            local knowledge, trip planning and personal assistance.
          </p>
        </div>
        <div className="team-grid">
          <article>
            <div className="team-icon">✦</div>
            <h3>Trip Planning</h3>
            <p>Helping you organize your Moroccan adventure.</p>
          </article>
          <article>
            <div className="team-icon">◆</div>
            <h3>Local Experiences</h3>
            <p>Discovering local culture and beautiful destinations.</p>
          </article>
          <article>
            <div className="team-icon">♥</div>
            <h3>Guest Support</h3>
            <p>Assistance before and during your travel arrangements.</p>
          </article>
        </div>
      </section>

      <section className="gallery-section section-padding" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">MOROCCO IN PICTURES</span>
          <h2>Our Gallery</h2>
        </div>
        <div className="gallery-grid">
          <div className="gallery-photo gallery-one" />
          <div className="gallery-photo gallery-two" />
          <div className="gallery-photo gallery-three" />
          <div className="gallery-photo gallery-four" />
        </div>
      </section>

      <section className="blog-section section-padding" id="blog">
        <div className="section-heading">
          <span className="eyebrow">TRAVEL INSPIRATION</span>
          <h2>Travel Guides & Stories</h2>
          <p>Ideas and inspiration for your next Moroccan journey.</p>
        </div>
        <div className="blog-placeholder">
          <h3>Discover Morocco</h3>
          <p>
            Travel guides and useful information about Marrakech,
            the Atlas Mountains and the Sahara Desert will be shared here.
          </p>
          <a href={whatsapp} target="_blank" rel="noreferrer">
            ASK HASSAN →
          </a>
        </div>
      </section>

      <section className="faq-section section-padding" id="faq">
        <div className="section-heading">
          <span className="eyebrow">NEED TO KNOW?</span>
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about traveling with us.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={index}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="reviews-strip" aria-label="Sample guest comments">
        <div className="reviews-track">
          {[0, 1].map((group) => (
            <div className="reviews-group" key={group}>
              {reviews.map((review, index) => (
                <div className="review-item" key={index}>
                  <span className="review-stars">★★★★★</span>
                  <span>{review}</span>
                  <span className="review-separator">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="sample-note">
          Sample comments for layout preview — replace with verified guest reviews.
        </p>
      </section>

      <section className="contact-section section-padding" id="contact">
        <span className="eyebrow">LET'S PLAN YOUR JOURNEY</span>
        <h2>Ready to Discover Morocco?</h2>
        <p>
          Tell us about your travel plans and let us help you organize
          your Moroccan experience.
        </p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button">
          ASK HASSAN
        </a>
        <div className="contact-details">
          <a href="mailto:info@plantomorocco.com">info@plantomorocco.com</a>
          <span>+212 673-785934</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <Link href="/" className="footer-logo">
              PLAN <span>TO MOROCCO</span>
            </Link>
            <p>
              Discover Morocco through meaningful journeys,
              beautiful destinations and local experiences.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#tours">Our Tours</a>
            <a href="#destinations">Destinations</a>
            <a href="#about">About Us</a>
            <a href="#team">Our Team</a>
          </div>
          <div>
            <h3>Information</h3>
            <a href="#faq">FAQ</a>
            <a href="#blog">Travel Guides</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h3>Contact Us</h3>
            <a href={whatsapp} target="_blank" rel="noreferrer">ASK HASSAN</a>
            <a href="mailto:info@plantomorocco.com">Email Us</a>
            <a
              href="https://www.instagram.com/atlas_mountains_visit/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
        </div>
      </footer>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          margin: 0;
          color: #292821;
          font-family: Arial, Helvetica, sans-serif;
        }

        a {
          text-decoration: none;
        }

        .site-header {
          min-height: 82px;
          padding: 15px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 22px;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 50;
          box-shadow: 0 2px 12px rgba(0,0,0,.06);
        }

        .logo, .footer-logo {
          color: #a45d35;
          font-weight: 800;
          font-size: 20px;
          white-space: nowrap;
        }

        .logo span, .footer-logo span {
          color: #292821;
        }

        .navigation {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 19px;
        }

        .navigation a {
          color: #37352f;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .navigation a:hover, .footer-main a:hover {
          color: #b77945;
        }

        .header-button, .primary-button {
          display: inline-block;
          background: #a65f38;
          color: white;
          padding: 14px 22px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          border-radius: 3px;
          white-space: nowrap;
        }

        .header-button:hover, .primary-button:hover {
          background: #804728;
        }

        .hero {
          min-height: 650px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          padding: 100px 20px;
          position: relative;
          background-image:
            linear-gradient(rgba(20,18,14,.48), rgba(20,18,14,.58)),
            url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=2000");
          background-position: center;
          background-size: cover;
        }

        .hero-content {
          max-width: 820px;
        }

        .eyebrow {
          color: #b77945;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .hero .eyebrow {
          color: #f1c18d;
        }

        .hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 1.08;
          margin: 20px 0;
        }

        .hero-content p {
          max-width: 650px;
          margin: 0 auto 30px;
          line-height: 1.9;
          font-size: 16px;
          color: #f5f1ec;
        }

        .hero-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .outline-button {
          display: inline-block;
          color: white;
          border: 1px solid white;
          padding: 14px 22px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .scroll-link {
          position: absolute;
          bottom: 25px;
          color: white;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .section-padding {
          padding: 85px 7%;
        }

        .intro {
          text-align: center;
          max-width: 900px;
          margin: auto;
        }

        .intro h2, .section-heading h2, .about-content h2,
        .contact-section h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
          color: #292821;
        }

        .intro p, .section-heading p {
          color: #77736b;
          line-height: 1.9;
          max-width: 700px;
          margin: 0 auto;
        }

        .tours-section, .gallery-section {
          background: #faf8f4;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 42px;
        }

        .tour-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        .tour-card {
          background: white;
          border: 1px solid #eee9e1;
          overflow: hidden;
          transition: transform .25s;
        }

        .tour-card:hover {
          transform: translateY(-5px);
        }

        .tour-image {
          height: 230px;
          background-size: cover;
          background-position: center;
        }

        .tour-card-content {
          padding: 23px;
        }

        .tour-card h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          line-height: 1.4;
        }

        .tour-card p {
          color: #77736b;
          font-size: 13px;
          line-height: 1.8;
          min-height: 70px;
        }

        .tour-card a, .blog-placeholder a {
          color: #a65f38;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .about-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 60px;
        }

        .about-image {
          min-height: 440px;
          background: url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000") center/cover;
        }

        .about-content p {
          color: #77736b;
          line-height: 1.9;
          margin-bottom: 18px;
        }

        .about-content .primary-button {
          margin-top: 15px;
        }

        .why-section {
          background: #f7f2eb;
        }

        .features-grid, .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .features-grid article, .team-grid article {
          text-align: center;
          background: white;
          padding: 30px 20px;
          border: 1px solid #eee7dc;
        }

        .features-grid article > span, .team-icon {
          color: #b77945;
          font-size: 29px;
        }

        .features-grid h3, .team-grid h3 {
          font-family: Georgia, serif;
          font-size: 19px;
        }

        .features-grid p, .team-grid p {
          color: #77736b;
          font-size: 13px;
          line-height: 1.8;
        }

        .destination-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .destination-card {
          min-height: 330px;
          display: flex;
          align-items: end;
          padding: 25px;
          background-size: cover;
          background-position: center;
          position: relative;
          isolation: isolate;
        }

        .destination-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(transparent, rgba(0,0,0,.7));
          z-index: -1;
        }

        .destination-card h3 {
          color: white;
          font-family: Georgia, serif;
          font-size: 26px;
        }

        .destination-marrakech {
          background-image: url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800");
        }

        .destination-atlas {
          background-image: url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800");
        }

        .destination-sahara {
          background-image: url("https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800");
        }

        .team-section {
          background: #faf8f4;
        }

        .team-grid {
          grid-template-columns: repeat(3, 1fr);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .gallery-photo {
          height: 240px;
          background-size: cover;
          background-position: center;
        }

        .gallery-one {
          background-image: url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700");
        }

        .gallery-two {
          background-image: url("https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700");
        }

        .gallery-three {
          background-image: url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700");
        }

        .gallery-four {
          background-image: url("https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=700");
        }

        .blog-placeholder {
          max-width: 750px;
          margin: auto;
          padding: 35px;
          border: 1px solid #eee7dc;
          text-align: center;
          background: #faf8f4;
        }

        .blog-placeholder h3 {
          font-family: Georgia, serif;
          font-size: 25px;
        }

        .blog-placeholder p {
          color: #77736b;
          line-height: 1.8;
        }

        .faq-section {
          background: #faf8f4;
        }

        .faq-list {
          max-width: 850px;
          margin: auto;
        }

        .faq-item {
          background: white;
          border: 1px solid #eee7dc;
          margin-bottom: 12px;
          padding: 20px 23px;
        }

        .faq-item summary {
          cursor: pointer;
          font-weight: 700;
          color: #34312b;
          list-style-position: outside;
        }

        .faq-item p {
          color: #77736b;
          line-height: 1.8;
          font-size: 14px;
          margin-bottom: 0;
        }

        .reviews-strip {
          overflow: hidden;
          padding: 19px 0 10px;
          background: #f7f2eb;
          border-top: 1px solid #eee5d9;
          border-bottom: 1px solid #eee5d9;
        }

        .reviews-track {
          display: flex;
          width: max-content;
          animation: review-scroll 45s linear infinite;
        }

        .reviews-strip:hover .reviews-track {
          animation-play-state: paused;
        }

        .reviews-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
        }

        .review-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 25px;
          white-space: nowrap;
          color: #51483f;
          font-size: 13px;
        }

        .review-stars {
          color: #d49b36;
          letter-spacing: 2px;
        }

        .review-separator {
          color: #b77945;
        }

        .sample-note {
          text-align: center;
          color: #8b8175;
          font-size: 10px;
          margin: 14px 10px 0;
        }

        @keyframes review-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .contact-section {
          text-align: center;
          background: #302b24;
          color: white;
        }

        .contact-section h2 {
          color: white;
        }

        .contact-section > p {
          max-width: 650px;
          margin: 0 auto 28px;
          color: #ded6cb;
          line-height: 1.9;
        }

        .contact-details {
          display: flex;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
          margin-top: 28px;
          color: #eee2d3;
          font-size: 13px;
        }

        .contact-details a {
          color: #eee2d3;
        }

        .site-footer {
          background: #211f1b;
          color: white;
          padding: 55px 7% 20px;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 35px;
          padding-bottom: 40px;
        }

        .footer-logo {
          display: inline-block;
          margin-bottom: 15px;
          color: #d99a6a;
        }

        .footer-logo span {
          color: white;
        }

        .footer-main p {
          color: #aaa49a;
          font-size: 13px;
          line-height: 1.8;
          max-width: 300px;
        }

        .footer-main h3 {
          font-size: 14px;
          margin-bottom: 20px;
        }

        .footer-main > div:not(:first-child) a {
          display: block;
          color: #aaa49a;
          font-size: 12px;
          margin: 12px 0;
        }

        .footer-bottom {
          border-top: 1px solid #403b34;
          padding-top: 20px;
          text-align: center;
          color: #999187;
          font-size: 11px;
        }

        @media (max-width: 1100px) {
          .site-header {
            flex-wrap: wrap;
          }

          .navigation {
            order: 3;
            width: 100%;
            overflow-x: auto;
            justify-content: flex-start;
            padding: 10px 0;
          }

          .tour-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .site-header {
            padding: 14px 5%;
            gap: 12px;
          }

          .logo {
            font-size: 17px;
          }

          .header-button {
            padding: 11px 13px;
            font-size: 10px;
          }

          .navigation {
            gap: 18px;
          }

          .navigation a {
            font-size: 11px;
          }

          .hero {
            min-height: 560px;
          }

          .hero-content p {
            font-size: 14px;
          }

          .section-padding {
            padding: 60px 6%;
          }

          .tour-grid, .destination-grid,
          .about-section, .team-grid {
            grid-template-columns: 1fr;
          }

          .about-image {
            min-height: 300px;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .gallery-photo {
            height: 170px;
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 400px) {
          .features-grid {
            grid-template-columns: 1fr;
          }

          .footer-main {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .reviews-track {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
