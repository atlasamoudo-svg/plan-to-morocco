"use client";

import { useState, useRef } from "react";
import Link from "next/link";

const WHATSAPP = "https://wa.me/212673785934";
const EMAIL = "info@plantomorocco.com";

const GOOGLE_BUSINESS =
  "https://maps.app.goo.gl/NQynAcUjAEYVRiCW7?g_st=ac";

const TRIPADVISOR =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d21510004-Reviews-Https_plantomorocco_com-Marrakech_Marrakech_Safi.html";

const tours = [
  {
    title: "Atlas Mountains Morocco",
    description:
      "Discover Berber villages, mountain landscapes and authentic experiences in the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    href: "/atlas-mountains",
  },
  {
    title: "Sahara Desert Morocco",
    description:
      "Explore the Moroccan Sahara, enjoy desert landscapes and experience unforgettable nights.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    href: "/sahara-desert",
  },
  {
    title: "Marrakech Day Trips",
    description:
      "Discover beautiful valleys, waterfalls, villages and remarkable places around Marrakech.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=85",
    href: "/marrakech-day-trips",
  },
  {
    title: "Trekking Mount Toubkal",
    description:
      "Experience mountain trekking and discover the spectacular landscapes of Mount Toubkal.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85",
    href: "/trekking-mount-toubkal",
  },
];

const faqs = [
  {
    question: "How can I book a tour with Plan to Morocco?",
    answer:
      "You can contact us through WhatsApp or email. Tell us your preferred experience, travel dates and number of participants. We will help you organize the details of your trip.",
  },
  {
    question: "Are your tours private or shared?",
    answer:
      "We focus on private travel experiences. Contact us with your plans so we can discuss the arrangements for your trip.",
  },
  {
    question: "Can I customize my itinerary?",
    answer:
      "Yes. You can contact us to discuss your interests, travel dates and preferred activities. We can help you plan an itinerary that suits your trip.",
  },
  {
    question: "What should I bring for a mountain trek?",
    answer:
      "We recommend comfortable hiking shoes, suitable clothing, a small backpack, sun protection and a reusable water bottle. The exact equipment depends on the route and season.",
  },
  {
    question: "Do I need experience for Mount Toubkal?",
    answer:
      "The level of difficulty depends on the itinerary and conditions. Tell us about your hiking experience before booking so we can help you choose a suitable trek.",
  },
  {
    question: "Are meals and accommodation included?",
    answer:
      "Inclusions vary depending on the tour. Please check the details of your selected itinerary or contact us before booking.",
  },
  {
    question: "What happens if the weather changes?",
    answer:
      "Mountain and outdoor activities depend on weather and local conditions. The route or schedule may need to change to help keep the experience safe.",
  },
  {
    question: "How can I get more information about prices?",
    answer:
      "Prices can depend on the itinerary, season and number of participants. Contact us with your travel details for information about your trip.",
  },
];

const team = [
  {
    title: "Trip Coordination",
    description:
      "Helping organize your itinerary and coordinate the details of your experience.",
  },
  {
    title: "Local Mountain Guides",
    description:
      "Local knowledge and support for mountain routes and outdoor experiences.",
  },
  {
    title: "Transport Team",
    description:
      "Helping coordinate transportation for your planned journey.",
  },
];

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.37ZM12 22c2.7 0 4.96-.9 6.62-2.4l-3.24-2.52c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.6-4.12H3.05v2.6A10 10 0 0 0 12 22ZM6.4 13.92a6.02 6.02 0 0 1 0-3.84v-2.6H3.05a10 10 0 0 0 0 9.04l3.35-2.6ZM12 5.96c1.47 0 2.8.5 3.84 1.5l2.88-2.88C16.95 2.96 14.7 2 12 2a10 10 0 0 0-8.95 5.48l3.35 2.6C7.2 7.72 9.4 5.96 12 5.96Z" />
    </svg>
  );
}

function TripadvisorIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 5.1c-3.1 0-5.9.8-8.2 2.2L1 6.4l1.4 3.1A6.3 6.3 0 0 0 12 18.1a6.3 6.3 0 0 0 9.6-8.6L23 6.4l-2.8.9A16.4 16.4 0 0 0 12 5.1Zm-5.7 9.8a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm11.4 0a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8ZM6.3 11.5a1.5 1.5 0 1 0 0 .1Zm11.4 0a1.5 1.5 0 1 0 0 .1Z" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoMuted, setVideoMuted] = useState(true);
  const videoRef = useRef<HTMLIFrameElement>(null);

  const closeMenu = () => setMenuOpen(false);

  const toggleVideoSound = () => {
    const nextMuted = !videoMuted;
    setVideoMuted(nextMuted);

    videoRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: nextMuted ? "mute" : "unMute",
        args: [],
      }),
      "https://www.youtube.com"
    );
  };

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="logo" onClick={closeMenu}>
            <span className="logo-main">PLAN TO MOROCCO</span>
            <span className="logo-sub">
              DISCOVER · EXPLORE · EXPERIENCE
            </span>
          </Link>

          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`navigation ${menuOpen ? "open" : ""}`}>
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/tours" onClick={closeMenu}>Tours</Link>
            <Link href="/our-team" onClick={closeMenu}>Our Team</Link>
            <Link href="/about-us" onClick={closeMenu}>About Us</Link>
            <Link href="/blog" onClick={closeMenu}>Blog</Link>
            <Link href="/contact" onClick={closeMenu}>Contact</Link>
          </nav>

          <a
            className="ask-button"
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            <span>ASK HASSAN</span>
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-video">
          <iframe
            ref={videoRef}
            src="https://www.youtube.com/embed/Z2bla84WBSw?autoplay=1&mute=1&loop=1&playlist=Z2bla84WBSw&start=0&end=50&controls=0&rel=0&playsinline=1&enablejsapi=1"
            title="Discover Morocco with Plan to Morocco"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MOROCCO</p>
          <h1>
            Discover Morocco
            <br />
            Beyond the Ordinary
          </h1>
          <p className="hero-description">
            Explore the Atlas Mountains, the Sahara Desert and the unforgettable
            places that make Morocco unique.
          </p>
          <div className="hero-actions">
            <Link href="/tours" className="primary-button">
              EXPLORE OUR TOURS
            </Link>
            <a
              href={WHATSAPP}
              className="outline-button"
              target="_blank"
              rel="noreferrer"
            >
              PLAN YOUR TRIP
            </a>
          </div>
        </div>

        <div className="hero-video-controls">
          <button
            type="button"
            onClick={toggleVideoSound}
            aria-label={videoMuted ? "Turn sound on" : "Mute video"}
          >
            {videoMuted ? "🔇 SOUND OFF" : "🔊 SOUND ON"}
          </button>
        </div>

        <div className="hero-bottom">
          YOUR MOROCCO EXPERIENCE STARTS HERE
        </div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow">A JOURNEY TO REMEMBER</p>
        <h2>Experience the Real Morocco</h2>
        <p className="section-lead">
          From the peaceful villages of the Atlas Mountains to the golden dunes
          of the Sahara, discover Morocco through meaningful journeys, local
          culture and extraordinary landscapes.
        </p>
      </section>

      <section className="tours-section section-pad" id="tours">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE OUR EXPERIENCES</p>
          <h2>Discover Our Tours</h2>
          <p>Find the journey that inspires you.</p>
        </div>

        <div className="tour-grid">
          {tours.map((tour) => (
            <Link href={tour.href} className="tour-card" key={tour.title}>
              <div className="tour-image">
                <img src={tour.image} alt={tour.title} />
                <span className="image-arrow">↗</span>
              </div>
              <div className="tour-card-content">
                <h3>{tour.title}</h3>
                <p>{tour.description}</p>
                <span className="discover-link">
                  DISCOVER MORE <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1200&q=85"
            alt="Moroccan architecture and landscape"
          />
        </div>
        <div className="about-content">
          <p className="eyebrow">ABOUT PLAN TO MOROCCO</p>
          <h2>Travel with a Local Perspective</h2>
          <p>
            Plan to Morocco is dedicated to helping travellers discover the
            beauty and diversity of Morocco. We focus on memorable journeys,
            local experiences and carefully coordinated travel arrangements.
          </p>
          <p>
            Whether you dream of mountain adventures, desert landscapes or
            day trips from Marrakech, we are here to help you plan your journey.
          </p>
          <Link href="/about-us" className="text-link">
            MORE ABOUT US →
          </Link>
        </div>
      </section>

      <section className="team-section section-pad" id="team">
        <div className="section-heading">
          <p className="eyebrow">THE PEOPLE BEHIND YOUR JOURNEY</p>
          <h2>Our Team</h2>
          <p>Local coordination and support throughout your experience.</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <div className="team-card" key={member.title}>
              <div className="team-symbol">✦</div>
              <h3>{member.title}</h3>
              <p>{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="destinations-section section-pad">
        <div className="section-heading">
          <p className="eyebrow">PLACES TO DISCOVER</p>
          <h2>Morocco Is Waiting for You</h2>
        </div>
        <div className="destination-grid">
          <div className="destination-card destination-large">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
              alt="Atlas Mountains"
            />
            <div>
              <span>01</span>
              <h3>Atlas Mountains</h3>
            </div>
          </div>
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85"
              alt="Sahara Desert"
            />
            <div>
              <span>02</span>
              <h3>Sahara Desert</h3>
            </div>
          </div>
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=85"
              alt="Marrakech"
            />
            <div>
              <span>03</span>
              <h3>Marrakech</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="section-heading">
          <p className="eyebrow">WHY TRAVEL WITH US</p>
          <h2>Travel Made Meaningful</h2>
        </div>
        <div className="why-grid">
          <div>
            <span>01</span>
            <h3>Local Knowledge</h3>
            <p>Discover places and experiences with local insight.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Personal Planning</h3>
            <p>Discuss your travel interests and plan your journey.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Flexible Experiences</h3>
            <p>Explore experiences that can suit your travel plans.</p>
          </div>
          <div>
            <span>04</span>
            <h3>Personal Support</h3>
            <p>
              Get in touch with us when you need help organizing your trip.
            </p>
          </div>
        </div>
      </section>

      <section className="gallery-section section-pad">
        <div className="section-heading">
          <p className="eyebrow">MOMENTS IN MOROCCO</p>
          <h2>Explore the Beauty of Morocco</h2>
        </div>
        <div className="gallery-grid">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"
            alt="Mountain landscape"
          />
          <img
            src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85"
            alt="Desert landscape"
          />
          <img
            src="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=900&q=85"
            alt="Moroccan architecture"
          />
          <img
            src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85"
            alt="Marrakech streets"
          />
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="faq-intro">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about our tours, planning and
            travelling in Morocco. If you need more information, contact us.
          </p>
          <a
            href={WHATSAPP}
            className="faq-contact"
            target="_blank"
            rel="noreferrer"
          >
            ASK US A QUESTION →
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${openFaq === index ? "active" : ""}`}
              key={faq.question}
            >
              <button
                className="faq-question"
                type="button"
                aria-expanded={openFaq === index}
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
              >
                <span>{faq.question}</span>
                <span className="faq-plus">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>
              {openFaq === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="contact-banner" id="contact">
        <div>
          <p className="eyebrow">LET'S PLAN YOUR JOURNEY</p>
          <h2>Your Moroccan Adventure Starts Here</h2>
          <p>Tell us what you would love to discover in Morocco.</p>
        </div>
        <a
          href={WHATSAPP}
          className="banner-button"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon /> ASK HASSAN
        </a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              PLAN TO MOROCCO
            </Link>
            <p>
              Discover Morocco through unforgettable journeys, local
              experiences and beautiful landscapes.
            </p>
          </div>

          <div className="footer-column">
            <h3>EXPLORE</h3>
            <Link href="/tours">All Tours</Link>
            <Link href="/atlas-mountains">Atlas Mountains</Link>
            <Link href="/sahara-desert">Sahara Desert</Link>
            <Link href="/marrakech-day-trips">Marrakech Day Trips</Link>
            <Link href="/trekking-mount-toubkal">Mount Toubkal</Link>
          </div>

          <div className="footer-column">
            <h3>INFORMATION</h3>
            <Link href="/about-us">About Us</Link>
            <Link href="/our-team">Our Team</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>GET IN TOUCH</h3>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp: +212 673-785934
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Marrakech, Morocco</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
          </p>
          <div className="social-links">
            <a
              href="https://www.instagram.com/atlas_mountains_visit/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={GOOGLE_BUSINESS}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Business"
            >
              <GoogleIcon />
            </a>
            <a
              href={TRIPADVISOR}
              target="_blank"
              rel="noreferrer"
              aria-label="Tripadvisor"
            >
              <TripadvisorIcon />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={27} />
      </a>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        :root {
          --green: #183e32;
          --green-dark: #102d24;
          --cream: #f5f1e9;
          --gold: #c49a55;
          --text: #303832;
          --muted: #727a73;
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          color: var(--text);
          background: #fff;
          font-family: 'DM Sans', sans-serif;
        }
        a { color: inherit; text-decoration: none; }
        button { font: inherit; }
        .section-pad { padding: 95px max(6%, calc((100% - 1250px) / 2)); }
        .eyebrow {
          color: var(--gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          margin: 0 0 17px;
        }
        h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; }
        h2 {
          color: var(--green);
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.2;
          margin: 0 0 20px;
        }
        .section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 48px;
        }
        .section-heading > p:last-child, .section-lead {
          color: var(--muted);
          line-height: 1.8;
        }

        .site-header {
          position: relative;
          z-index: 50;
          background: #fff;
          box-shadow: 0 3px 20px rgba(0,0,0,.06);
        }
        .header-inner {
          max-width: 1400px;
          min-height: 88px;
          margin: auto;
          padding: 0 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          position: relative;
        }
        .logo { display: flex; flex-direction: column; gap: 5px; }
        .logo-main, .footer-logo {
          color: var(--green);
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 19px;
        }
        .logo-sub { color: #8a8d83; font-size: 8px; letter-spacing: 2px; }
        .menu-button {
          display: flex !important;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 44px;
          height: 44px;
          padding: 8px;
          border: 1px solid #e4e7e2;
          border-radius: 5px;
          background: #fff;
          cursor: pointer;
          order: 2;
          flex-shrink: 0;
        }
        .menu-button span {
          display: block !important;
          width: 25px;
          height: 2px;
          background: var(--green);
          border-radius: 3px;
        }
        .navigation {
          display: none;
          position: absolute;
          top: calc(100% - 1px);
          right: 5%;
          width: 250px;
          padding: 14px;
          flex-direction: column;
          gap: 0;
          background: white;
          box-shadow: 0 12px 30px rgba(0,0,0,.14);
          border-top: 3px solid var(--gold);
          z-index: 100;
        }
        .navigation.open { display: flex !important; }
        .navigation a {
          padding: 14px 12px;
          color: var(--green);
          font-size: 13px;
          border-bottom: 1px solid #eee;
          transition: .2s;
        }
        .navigation a:hover { color: var(--gold); padding-left: 18px; }
        .navigation a:last-child { border-bottom: 0; }
        .ask-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 19px;
          background: var(--green);
          color: white;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          border-radius: 3px;
          transition: .25s;
          order: 3;
          white-space: nowrap;
        }
        .ask-button:hover, .banner-button:hover { background: var(--gold); }

        .hero {
          min-height: 650px;
          height: min(78vh, 820px);
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #172d25;
          color: white;
        }
        .hero-video, .hero-overlay { position: absolute; inset: 0; }
        .hero-video { overflow: hidden; pointer-events: none; }
        .hero-video iframe {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 56.25vw;
          min-width: 177.78vh;
          min-height: 100vh;
          transform: translate(-50%, -50%);
          border: 0;
          pointer-events: none;
        }
        .hero-overlay {
          background: linear-gradient(90deg, rgba(8,25,19,.78), rgba(8,25,19,.35) 65%, rgba(8,25,19,.18));
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 850px;
          padding: 70px 8%;
        }
        .hero h1 {
          color: white;
          font-size: clamp(44px, 6.5vw, 82px);
          line-height: 1.08;
          font-weight: 500;
          margin: 0 0 23px;
        }
        .hero-description {
          max-width: 570px;
          color: rgba(255,255,255,.88);
          line-height: 1.8;
          font-size: 16px;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 34px;
        }
        .primary-button, .outline-button, .banner-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 23px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.2px;
          transition: .25s;
        }
        .primary-button { background: var(--gold); color: white; }
        .primary-button:hover { background: white; color: var(--green); }
        .outline-button {
          border: 1px solid rgba(255,255,255,.7);
          color: white;
        }
        .outline-button:hover { background: white; color: var(--green); }

        /* SOUND BUTTON - RIGHT SIDE */
        .hero-video-controls {
          position: absolute;
          z-index: 5;
          bottom: 65px;
          right: 6%;
          left: auto;
        }
        .hero-video-controls button {
          background: rgba(24, 62, 50, 0.85);
          color: white;
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 5px;
          padding: 10px 15px;
          font-size: 10px;
          letter-spacing: 1px;
          cursor: pointer;
        }
        .hero-video-controls button:hover { background: var(--gold); }

        .hero-bottom {
          position: absolute;
          z-index: 2;
          bottom: 25px;
          right: 6%;
          color: rgba(255,255,255,.8);
          font-size: 9px;
          letter-spacing: 2px;
        }

        .intro { text-align: center; max-width: 950px; margin: auto; }
        .section-lead { max-width: 760px; margin: auto; font-size: 16px; }

        .tours-section { background: var(--cream); }
        .tour-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        .tour-card {
          display: block;
          background: white;
          transition: transform .3s, box-shadow .3s;
          overflow: hidden;
        }
        .tour-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(0,0,0,.1);
        }
        .tour-image { height: 235px; position: relative; overflow: hidden; }
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .5s;
        }
        .tour-card:hover .tour-image img { transform: scale(1.06); }
        .image-arrow {
          position: absolute;
          right: 15px;
          bottom: 15px;
          width: 37px;
          height: 37px;
          display: grid;
          place-items: center;
          background: var(--gold);
          color: white;
          border-radius: 50%;
        }
        .tour-card-content { padding: 24px 21px 26px; }
        .tour-card h3 {
          color: var(--green);
          font-size: 21px;
          line-height: 1.3;
          margin: 0 0 12px;
        }
        .tour-card p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.75;
          min-height: 70px;
        }
        .discover-link {
          color: var(--green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .discover-link span { color: var(--gold); margin-left: 7px; }

        .about-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8%;
          align-items: center;
        }
        .about-image { height: 470px; overflow: hidden; }
        .about-image img { width: 100%; height: 100%; object-fit: cover; }
        .about-content p:not(.eyebrow) {
          color: var(--muted);
          line-height: 1.9;
          font-size: 14px;
        }
        .text-link {
          display: inline-block;
          margin-top: 18px;
          color: var(--green);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          border-bottom: 1px solid var(--gold);
          padding-bottom: 8px;
        }

        .team-section { background: var(--cream); }
        .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .team-card { background: white; padding: 35px 28px; text-align: center; }
        .team-symbol { color: var(--gold); font-size: 35px; margin-bottom: 15px; }
        .team-card h3 { color: var(--green); font-size: 22px; }
        .team-card p { color: var(--muted); line-height: 1.7; font-size: 13px; }

        .destination-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          gap: 18px;
        }
        .destination-card { height: 340px; position: relative; overflow: hidden; }
        .destination-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .5s;
        }
        .destination-card:hover img { transform: scale(1.06); }
        .destination-card:after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(transparent 40%, rgba(0,0,0,.7));
        }
        .destination-card div {
          position: absolute;
          z-index: 1;
          bottom: 22px;
          left: 23px;
          color: white;
        }
        .destination-card span {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 2px;
        }
        .destination-card h3 {
          font-size: 25px;
          margin: 7px 0 0;
          color: white;
        }

        .why-section { background: var(--green); color: white; }
        .why-section h2 { color: white; }
        .why-section .section-heading > p:last-child {
          color: rgba(255,255,255,.7);
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }
        .why-grid > div {
          border-top: 1px solid rgba(255,255,255,.25);
          padding-top: 22px;
        }
        .why-grid span { color: var(--gold); font-size: 12px; }
        .why-grid h3 { color: white; font-size: 21px; }
        .why-grid p {
          color: rgba(255,255,255,.7);
          font-size: 13px;
          line-height: 1.8;
        }

        .gallery-section { background: var(--cream); }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 13px;
        }
        .gallery-grid img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          transition: .3s;
        }
        .gallery-grid img:hover { transform: translateY(-5px); }

        .faq-section {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 8%;
          align-items: start;
        }
        .faq-intro { position: sticky; top: 30px; }
        .faq-intro p:not(.eyebrow) {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }
        .faq-contact {
          display: inline-block;
          color: var(--green);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-top: 18px;
          border-bottom: 1px solid var(--gold);
          padding-bottom: 8px;
        }
        .faq-list { border-top: 1px solid #e5e5e0; }
        .faq-item { border-bottom: 1px solid #e5e5e0; }
        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          text-align: left;
          border: 0;
          background: transparent;
          padding: 22px 3px;
          color: var(--green);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
        .faq-plus {
          color: var(--gold);
          font-size: 25px;
          font-weight: 400;
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          display: grid;
          place-items: center;
        }
        .faq-answer { padding: 0 35px 20px 3px; }
        .faq-answer p {
          margin: 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.85;
        }

        .contact-banner {
          padding: 65px 8%;
          background: var(--green);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }
        .contact-banner h2 { color: white; margin-bottom: 10px; }
        .contact-banner p:not(.eyebrow) { color: rgba(255,255,255,.75); }
        .banner-button { background: var(--gold); color: white; white-space: nowrap; }

        .footer { background: #102820; color: white; padding: 65px 6% 0; }
        .footer-main {
          max-width: 1300px;
          margin: auto;
          padding-bottom: 45px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 40px;
        }
        .footer-logo {
          color: white;
          display: inline-block;
          margin-bottom: 18px;
        }
        .footer-brand p {
          color: rgba(255,255,255,.6);
          font-size: 13px;
          line-height: 1.8;
          max-width: 280px;
        }
        .footer-column { display: flex; flex-direction: column; gap: 13px; }
        .footer-column h3 {
          color: var(--gold);
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          letter-spacing: 2px;
          margin: 0 0 9px;
        }
        .footer-column a, .footer-column span {
          color: rgba(255,255,255,.7);
          font-size: 12px;
          transition: .2s;
        }
        .footer-column a:hover { color: var(--gold); }
        .footer-bottom {
          max-width: 1300px;
          margin: auto;
          min-height: 75px;
          border-top: 1px solid rgba(255,255,255,.15);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .footer-bottom p { color: rgba(255,255,255,.55); font-size: 11px; }
        .social-links { display: flex; align-items: center; gap: 17px; }
        .social-links a {
          color: white;
          transition: .2s;
          display: flex;
        }
        .social-links a:hover {
          color: var(--gold);
          transform: translateY(-2px);
        }
        .floating-whatsapp {
          position: fixed;
          z-index: 80;
          right: 22px;
          bottom: 22px;
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #1eaa62;
          color: white;
          box-shadow: 0 5px 20px rgba(0,0,0,.2);
          transition: .2s;
        }
        .floating-whatsapp:hover { transform: scale(1.08); }

        @media (max-width: 1000px) {
          .tour-grid { grid-template-columns: repeat(2, 1fr); }
          .why-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-main { grid-template-columns: repeat(2, 1fr); }
          .destination-grid { grid-template-columns: repeat(2, 1fr); }
          .destination-large { grid-column: span 2; }
        }

        @media (max-width: 650px) {
          .header-inner { min-height: 75px; padding: 0 4%; gap: 10px; }
          .logo-main { font-size: 14px; letter-spacing: 1px; }
          .logo-sub { font-size: 6px; letter-spacing: 1px; }
          .ask-button { padding: 11px 10px; font-size: 9px; gap: 5px; }
          .ask-button svg { width: 16px; height: 16px; }
          .menu-button { width: 39px; height: 39px; }
          .navigation { right: 4%; width: min(280px, 92vw); }
          .hero { min-height: 610px; height: 76vh; }
          .hero-content { padding: 55px 7%; }
          .hero h1 { font-size: 44px; }
          .hero-description { font-size: 14px; }
          .hero-bottom { font-size: 8px; right: 7%; }

          /* SOUND BUTTON ON THE RIGHT ON MOBILE */
          .hero-video-controls {
            bottom: 65px;
            right: 7%;
            left: auto;
          }

          .section-pad { padding: 68px 6%; }
          .tour-grid { grid-template-columns: 1fr; }
          .tour-image { height: 250px; }
          .tour-card p { min-height: auto; }
          .about-section { grid-template-columns: 1fr; gap: 30px; }
          .about-image { height: 300px; }
          .team-grid { grid-template-columns: 1fr; }
          .destination-grid { grid-template-columns: 1fr; }
          .destination-large { grid-column: auto; }
          .destination-card { height: 280px; }
          .why-grid { grid-template-columns: 1fr 1fr; gap: 22px; }
          .gallery-grid { grid-template-columns: 1fr 1fr; }
          .gallery-grid img { height: 170px; }
          .faq-section { grid-template-columns: 1fr; gap: 35px; }
          .faq-intro { position: static; }
          .contact-banner {
            padding: 55px 7%;
            flex-direction: column;
            align-items: flex-start;
          }
          .footer-main { grid-template-columns: 1fr 1fr; gap: 32px 20px; }
          .footer-bottom {
            padding: 20px 0;
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 380px) {
          .logo-main { font-size: 12px; }
          .ask-button { padding: 10px 8px; }
          .hero h1 { font-size: 38px; }
          .footer-main { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
