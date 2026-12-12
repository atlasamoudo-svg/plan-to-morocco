
import Link from "next/link";

const tours = [
  {
    number: "01",
    title: "Atlas Mountains",
    description:
      "Discover Berber villages, mountain valleys, scenic trails and authentic experiences in the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    href: "/tours/atlas-mountains",
  },
  {
    number: "02",
    title: "Sahara Desert",
    description:
      "Experience golden dunes, desert camps, camel rides and unforgettable nights under the stars.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000",
    href: "/tours/sahara-desert",
  },
  {
    number: "03",
    title: "Marrakech Day Trips",
    description:
      "Explore beautiful landscapes, waterfalls, traditional villages and the best places around Marrakech.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1000",
    href: "/tours/marrakech-day-trips",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="logo">
          PLAN <span>TO MOROCCO</span>
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/tours">Tours</Link>
          <Link href="/destinations">Destinations</Link>
          <Link href="/about">About Us</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <a
          className="header-button"
          href="https://wa.me/212673785934"
          target="_blank"
        >
          Book Your Trip
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">DISCOVER THE BEAUTY OF MOROCCO</p>
          <h1>
            YOUR JOURNEY.
            <br />
            OUR MOROCCO.
          </h1>
          <p className="hero-description">
            Private journeys, authentic experiences and unforgettable
            adventures across Morocco.
          </p>
          <div className="hero-actions">
            <Link href="/tours" className="primary-button">
              Explore Our Tours
            </Link>
            <a
              href="https://wa.me/212673785934"
              className="outline-button"
              target="_blank"
            >
              Plan Your Trip
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>ATLAS MOUNTAINS</span>
          <span>SAHARA DESERT</span>
          <span>MARRAKECH</span>
        </div>
      </section>

      <section className="intro section-padding">
        <p className="eyebrow">WELCOME TO PLAN TO MOROCCO</p>
        <h2>Discover Morocco Beyond the Ordinary</h2>
        <p>
          From the peaks of the Atlas Mountains to the golden Sahara dunes,
          discover Morocco through memorable journeys and local experiences.
          We help you plan your adventure around your interests and travel
          style.
        </p>
      </section>

      <section className="tours-section section-padding">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE MOROCCO</p>
            <h2>Find Your Next Adventure</h2>
          </div>
          <Link href="/tours" className="text-link">
            View All Tours →
          </Link>
        </div>

        <div className="tour-grid">
          {tours.map((tour) => (
            <Link href={tour.href} className="tour-card" key={tour.number}>
              <div
                className="tour-image"
                style={{ backgroundImage: `url(${tour.image})` }}
              >
                <span className="tour-number">{tour.number}</span>
              </div>
              <div className="tour-info">
                <h3>{tour.title}</h3>
                <p>{tour.description}</p>
                <span className="discover-link">DISCOVER MORE →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section section-padding">
        <div>
          <p className="eyebrow">TRAVEL WITH LOCAL EXPERTS</p>
          <h2>Morocco Is More Than a Destination. It Is an Experience.</h2>
        </div>
        <div>
          <p>
            Discover the culture, landscapes and traditions of Morocco.
            Whether you dream of mountain adventures, desert journeys or
            day trips from Marrakech, let us help you create your journey.
          </p>
          <Link href="/about" className="primary-button">
            About Us
          </Link>
        </div>
      </section>

      <section className="contact-banner">
        <p className="eyebrow">YOUR MOROCCAN ADVENTURE STARTS HERE</p>
        <h2>Let's Plan Your Journey</h2>
        <p>Tell us what you dream of discovering in Morocco.</p>
        <a
          href="https://wa.me/212673785934"
          target="_blank"
          className="primary-button"
        >
          Contact Us on WhatsApp
        </a>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <Link href="/" className="logo">
            PLAN <span>TO MOROCCO</span>
          </Link>
          <p>Discover Morocco. Experience More.</p>
        </div>
        <div className="footer-links">
          <Link href="/tours">Tours</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <a href="mailto:info@plantomorocco.com">
            info@plantomorocco.com
          </a>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
