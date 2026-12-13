"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const WHATSAPP = "https://wa.me/212673785934";
const VIDEO_ID = "Z2bla84WBSw";
const YOUTUBE_ORIGIN = "https://www.youtube.com";

const NAV_ITEMS: [string, string][] = [
  ["Home", "/"],
  ["Tours", "/tours"],
  ["Our Team", "/our-team"],
  ["About Us", "/about-us"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

const TOURS = [
  {
    title: "Atlas Mountains Morocco",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    description: "Discover Berber villages and spectacular mountain landscapes.",
    href: "/atlas-mountains",
  },
  {
    title: "Sahara Desert Morocco",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000",
    description: "Experience golden dunes and unforgettable desert nights.",
    href: "/sahara-desert",
  },
  {
    title: "Marrakech Day Trips",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1000",
    description: "Explore Marrakech and the beautiful places around it.",
    href: "/marrakech-day-trips",
  },
  {
    title: "Trekking Mount Toubkal",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1000",
    description: "Discover the High Atlas and climb North Africa's highest peak.",
    href: "/trekking-mount-toubkal",
  },
];

const TEAM = [
  { title: "Trip Coordination", description: "Organizing journeys and helping guests plan their Moroccan experience." },
  { title: "Local Mountain Guides", description: "Local professionals sharing their knowledge of the Atlas Mountains." },
  { title: "Transport Team", description: "Helping guests travel comfortably between destinations." },
];

const FAQS = [
  { q: "Are your tours private?", a: "We focus on private trips and tailor-made experiences." },
  { q: "Can I customize my trip?", a: "Yes. Contact us and we can discuss your travel plans." },
  { q: "How can I book?", a: "Send us your travel dates and plans through WhatsApp." },
  { q: "Is transport included?", a: "Transport details depend on the selected tour." },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 .8A15 15 0 0 0 3.1 23.5L1 31l7.7-2A15.1 15.1 0 1 0 16 .8Zm0 27.5a12.3 12.3 0 0 1-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.4 12.4 0 1 1 16 28.3Zm6.8-9.3c-.4-.2-2.2-1.1-2.5-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7-.1-.2-.9-2.1-1.2-2.8-.3-.7-.6-.6-.9-.6h-.7c-.2 0-.7.1-1.1.5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 3.9c.2.3 2.7 4.1 6.5 5.7.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.7 4.7 0 0 1-2 3.1v2.6h3.3c1.9-1.8 2.9-4.4 2.9-7.6Z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3v2.7A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 13.8a6 6 0 0 1 0-3.6V7.5H3a10 10 0 0 0 0 9l3.4-2.7Z" />
      <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-9 5.5l3.4 2.7C7.2 7.8 9.4 6 12 6Z" />
    </svg>
  );
}

function TripadvisorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="7" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="7" cy="12" r="1.5" fill="currentColor" />
      <circle cx="17" cy="12" r="1.5" fill="currentColor" />
      <path d="M10.5 12h3M3 6l3 2M21 6l-3 2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
      <path d="m10 9 5 3-5 3V9Z" fill="#182a21" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M16 2h3c.2 2 1.3 3.5 3 4v3c-2.1 0-4-.8-5.5-2.1v8.2a6.1 6.1 0 1 1-6.1-6.1c.5 0 1 .1 1.5.2v3.2a3.1 3.1 0 1 0 1.6 2.7V2h2.5Z" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const videoRef = useRef<HTMLIFrameElement>(null);

  const postToPlayer = (func: string, args: unknown[] = []) => {
    videoRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      YOUTUBE_ORIGIN
    );
  };

  const toggleSound = () => {
    if (!videoRef.current?.contentWindow) return;
    postToPlayer(soundOn ? "mute" : "unMute");
    postToPlayer("playVideo");
    setSoundOn((current) => !current);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <link rel="preconnect" href="https://www.youtube.com" />
      <link rel="preconnect" href="https://i.ytimg.com" />
      <link rel="preconnect" href="https://googlevideo.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.youtube.com" />

      <header className="header">
        <Link href="/" className="logo" onClick={closeMenu}>
          PLAN <span>TO MOROCCO</span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "navigation open" : "navigation"}>
          {NAV_ITEMS.map(([label, href]) => (
            <Link key={href} href={href} onClick={closeMenu}>
              {label}
            </Link>
          ))}
        </nav>

        <a className="whatsapp-button" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          ASK HASSAN
        </a>
      </header>

      <section className="hero">
        <iframe
          ref={videoRef}
          className="hero-video"
          loading="eager"
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&start=30&end=70&controls=0&rel=0&playsinline=1&enablejsapi=1`}
          title="Discover Morocco"
          allow="autoplay; encrypted-media; picture-in-picture"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MOROCCO</p>
          <h1>Discover the Beauty of Morocco</h1>
          <p>
            Explore the Atlas Mountains, experience the Sahara Desert and
            discover the magic of Marrakech.
          </p>
          <a href={WHATSAPP} className="primary-button" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            ASK HASSAN
          </a>
        </div>

        <button
          type="button"
          className="hero-gallery-button"
          onClick={() => setGalleryOpen((current) => !current)}
          aria-label={galleryOpen ? "Hide photos" : "Show photos"}
          aria-expanded={galleryOpen}
          title={galleryOpen ? "Hide photos" : "Show photos"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </button>

        {galleryOpen && (
          <div className="hero-gallery-panel">
            <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=500" alt="Marrakech" loading="lazy" decoding="async" />
            <img src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500" alt="Morocco desert" loading="lazy" decoding="async" />
            <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500" alt="Atlas Mountains" loading="lazy" decoding="async" />
          </div>
        )}
      </section>

      <div className="video-sound-row">
        <button
          type="button"
          className="sound-button"
          onClick={toggleSound}
          aria-label={soundOn ? "Mute video" : "Unmute video"}
          title={soundOn ? "Mute video" : "Unmute video"}
          aria-pressed={soundOn}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            {soundOn ? (
              <>
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M19 5a10 10 0 0 1 0 14" />
              </>
            ) : (
              <path d="m17 9 5 6m0-6-5 6" />
            )}
          </svg>
        </button>
      </div>

      <section className="intro section">
        <p className="eyebrow">TRAVEL YOUR WAY</p>
        <h2>Discover Morocco with Us</h2>
        <p>
          From mountain adventures to desert journeys, discover Morocco
          through meaningful local experiences and tailor-made trips.
        </p>
      </section>

      <section className="section tours-section" id="tours">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE MOROCCO</p>
          <h2>Our Tours</h2>
          <p>Choose your next Moroccan adventure.</p>
        </div>

        <div className="tour-grid">
          {TOURS.map((tour) => (
            <Link href={tour.href} className="tour-card" key={tour.title}>
              <div className="tour-image">
                <img src={tour.image} alt={tour.title} loading="lazy" decoding="async" />
              </div>
              <div className="tour-info">
                <h3>{tour.title}</h3>
                <p>{tour.description}</p>
                <span>Discover More →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div>
          <p className="eyebrow">ABOUT PLAN TO MOROCCO</p>
          <h2>Discover Morocco Beyond the Ordinary</h2>
          <p>
            We help travelers discover Morocco through private journeys,
            beautiful destinations and local experiences.
          </p>
          <Link href="/about-us" className="text-link">Our Story →</Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1000"
          alt="Morocco mountain landscape"
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="section team-section" id="team">
        <div className="section-heading">
          <p className="eyebrow">THE PEOPLE BEHIND YOUR JOURNEY</p>
          <h2>Our Team</h2>
          <p>Local knowledge, careful planning and warm Moroccan hospitality.</p>
        </div>

        <div className="team-grid">
          {TEAM.map((member) => (
            <article className="team-card" key={member.title}>
              <div className="team-placeholder">✦</div>
              <h3>{member.title}</h3>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section destinations">
        <div className="section-heading">
          <p className="eyebrow">PLACES TO DISCOVER</p>
          <h2>Explore Morocco</h2>
        </div>
        <div className="destination-grid">
          <div className="destination marrakech">Marrakech</div>
          <div className="destination atlas">Atlas Mountains</div>
          <div className="destination sahara">Sahara Desert</div>
        </div>
      </section>

      <section className="section why-section">
        <p className="eyebrow">WHY TRAVEL WITH US</p>
        <h2>Travel with Confidence</h2>
        <div className="why-grid">
          <div>
            <h3>Local Knowledge</h3>
            <p>Discover Morocco with local insight.</p>
          </div>
          <div>
            <h3>Private Experiences</h3>
            <p>Journeys planned around your preferences.</p>
          </div>
          <div>
            <h3>Personal Support</h3>
            <p>Direct communication when planning your trip.</p>
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="section-heading">
          <p className="eyebrow">MOMENTS IN MOROCCO</p>
          <h2>Our Gallery</h2>
        </div>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700" alt="Marrakech" loading="lazy" decoding="async" />
          <img src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700" alt="Morocco desert" loading="lazy" decoding="async" />
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700" alt="Mountains" loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading">
          <p className="eyebrow">NEED TO KNOW</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">LET'S PLAN YOUR JOURNEY</p>
        <h2>Your Moroccan Adventure Starts Here</h2>
        <p>Tell us what you would like to discover.</p>
        <a href={WHATSAPP} className="primary-button" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          ASK HASSAN
        </a>
        <p className="contact-email">
          <a href="mailto:info@plantomorocco.com">info@plantomorocco.com</a>
        </p>
      </section>

      <footer className="footer">
        <Link href="/" className="logo">PLAN TO MOROCCO</Link>
        <p>Discover Morocco Your Way.</p>

        <div className="footer-links">
          {NAV_ITEMS.slice(1).map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </div>

        <div className="footer-socials">
          <a href="https://maps.app.goo.gl/NQynAcUjAEVYRiCW7?g_st=ac" target="_blank" rel="noopener noreferrer">
            <GoogleIcon />
            <span>Google Reviews</span>
          </a>
          <a
            href="https://www.tripadvisor.com/Attraction_Review-g293734-d21510004-Reviews-Https_plantomorocco_com-Marrakech_Marrakech_Safi.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TripadvisorIcon />
            <span>Tripadvisor</span>
          </a>
          <a href="https://www.instagram.com/atlas_mountains_visit/" target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            <span>Instagram</span>
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
          <div className="social-coming-soon">
            <YoutubeIcon />
            <span>YouTube</span>
          </div>
          <div className="social-coming-soon">
            <TikTokIcon />
            <span>TikTok</span>
          </div>
        </div>

        <p className="footer-note">Find us on Google and Tripadvisor.</p>
        <p>© {new Date().getFullYear()} Plan to Morocco. All rights reserved.</p>
      </footer>

      <a
        className="floating-whatsapp"
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; color: #242820; font-family: Arial, sans-serif; }
        a { text-decoration: none; color: inherit; }
        img { display: block; max-width: 100%; }

        .header {
          min-height: 82px;
          padding: 14px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          background: white;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 15px #0000000c;
        }
        .logo {
          font-weight: 900;
          font-size: 19px;
          letter-spacing: 1px;
          color: #253d30;
          white-space: nowrap;
        }
        .logo span { color: #b67a40; }

        .menu-button {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          padding: 8px;
          order: 2;
          position: relative;
          z-index: 110;
        }
        .menu-button span {
          display: block;
          width: 28px;
          height: 3px;
          background: #253d30;
          margin: 3px 0;
          border-radius: 5px;
          transition: 0.2s;
        }

        .navigation {
          display: none;
          position: absolute;
          top: 100%;
          right: 5%;
          width: 260px;
          flex-direction: column;
          background: white;
          box-shadow: 0 12px 30px #00000020;
          border-radius: 8px;
          overflow: hidden;
          z-index: 105;
        }
        .navigation.open { display: flex; }
        .navigation a {
          padding: 16px 20px;
          border-bottom: 1px solid #eeeeea;
          font-size: 14px;
          font-weight: 600;
        }
        .navigation a:hover,
        .footer a:hover { color: #b67a40; }

        .whatsapp-button,
        .primary-button {
          background: #238b50;
          color: white;
          padding: 13px 20px;
          border-radius: 5px;
          font-weight: 700;
          font-size: 13px;
          display: inline-flex;
          gap: 9px;
          align-items: center;
          justify-content: center;
        }
        .whatsapp-button {
          flex: 0 0 auto;
          white-space: nowrap;
          padding: 10px 14px;
          font-size: 11px;
        }
        .whatsapp-button svg,
        .primary-button svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .hero {
          min-height: 620px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 80px 9%;
          color: white;
          background: #263d30;
        }
        .hero-video {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          min-width: 177.78vh;
          min-height: 56.25vw;
          transform: translate(-50%, -50%);
          border: 0;
          pointer-events: none;
        }

        .hero-gallery-button {
          position: absolute;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          padding: 11px;
          border: 1px solid #ffffffa8;
          border-radius: 7px;
          background: #172820a6;
          color: white;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: background 0.2s, transform 0.2s;
        }
        .hero-gallery-button:hover {
          background: #b67a40e8;
          transform: translateY(-50%) scale(1.04);
        }
        .hero-gallery-button svg {
          width: 25px;
          height: 25px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .hero-gallery-panel {
          position: absolute;
          right: 82px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          display: grid;
          grid-template-columns: repeat(3, 76px);
          gap: 7px;
          padding: 7px;
          border: 1px solid #ffffff70;
          border-radius: 8px;
          background: #172820c9;
          backdrop-filter: blur(8px);
        }
        .hero-gallery-panel img {
          width: 76px;
          height: 76px;
          object-fit: cover;
          border-radius: 5px;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #101b18c9, #101b1830);
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
        }
        .hero h1 {
          font-size: clamp(42px, 6vw, 75px);
          line-height: 1.08;
          margin: 15px 0;
        }
        .hero-content > p:not(.eyebrow) {
          font-size: 18px;
          line-height: 1.8;
          max-width: 570px;
          margin-bottom: 30px;
        }

        .video-sound-row {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 12px 0;
          background: #263d30;
        }
        .sound-button {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          border: 1px solid #ffffff80;
          border-radius: 50%;
          background: transparent;
          color: white;
          cursor: pointer;
          padding: 10px;
        }
        .sound-button svg {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .eyebrow {
          color: #bd874d;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .section { padding: 85px 7%; }
        .intro,
        .section-heading {
          text-align: center;
          max-width: 760px;
          margin: auto;
        }
        .section h2,
        .section-heading h2,
        .contact-section h2 {
          font-size: clamp(30px, 4vw, 44px);
          margin: 12px 0;
          color: #263b30;
        }
        .intro > p:last-child,
        .section-heading > p:last-child {
          color: #73786f;
          line-height: 1.8;
        }

        .tours-section,
        .team-section,
        .gallery-section { background: #f7f7f3; }

        .tour-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          margin-top: 45px;
        }
        .tour-card {
          background: white;
          border-radius: 9px;
          overflow: hidden;
          box-shadow: 0 8px 28px #0000000b;
          transition: transform 0.25s;
          display: block;
        }
        .tour-card:hover { transform: translateY(-6px); }
        .tour-image { height: 230px; overflow: hidden; }
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        .tour-card:hover img { transform: scale(1.05); }
        .tour-info { padding: 20px; }
        .tour-info h3,
        .team-card h3 {
          color: #293d30;
          font-size: 19px;
        }
        .tour-info p,
        .team-card p {
          color: #747970;
          line-height: 1.7;
          font-size: 14px;
        }
        .tour-info span,
        .text-link {
          color: #b67a40;
          font-weight: 700;
          font-size: 13px;
        }

        .about {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
          align-items: center;
        }
        .about p {
          line-height: 1.9;
          color: #70766e;
        }
        .about img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 9px;
        }

        .team-grid,
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-top: 40px;
        }
        .team-card {
          text-align: center;
          padding: 30px 22px;
          background: white;
          border-radius: 8px;
        }
        .team-placeholder {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #e9eee7;
          color: #b67a40;
          font-size: 35px;
          margin: auto;
        }

        .destination-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 35px;
        }
        .destination {
          height: 270px;
          display: flex;
          align-items: end;
          padding: 25px;
          color: white;
          font-size: 25px;
          font-weight: 800;
          border-radius: 8px;
          background-position: center;
          background-size: cover;
        }
        .marrakech {
          background-image: linear-gradient(0deg, #0009, transparent), url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=900");
        }
        .atlas {
          background-image: linear-gradient(0deg, #0009, transparent), url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900");
        }
        .sahara {
          background-image: linear-gradient(0deg, #0009, transparent), url("https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900");
        }

        .why-section { text-align: center; }
        .why-grid > div {
          padding: 25px;
          background: #f7f7f3;
          border-radius: 8px;
        }
        .why-grid p {
          color: #73786f;
          line-height: 1.7;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 35px;
        }
        .gallery-grid img {
          width: 100%;
          height: 270px;
          object-fit: cover;
          border-radius: 8px;
        }

        .faq-list {
          max-width: 800px;
          margin: 35px auto 0;
        }
        .faq-list details {
          padding: 20px;
          border-bottom: 1px solid #e5e5df;
        }
        .faq-list summary {
          cursor: pointer;
          font-weight: 700;
          color: #293d30;
        }
        .faq-list details p {
          color: #70766e;
          line-height: 1.7;
        }

        .contact-section {
          text-align: center;
          padding: 85px 20px;
          background: #263d30;
          color: white;
        }
        .contact-section h2 { color: white; }
        .contact-section > p:not(.eyebrow) { color: #e0e6df; }
        .contact-email { margin-top: 25px; }

        .footer {
          background: #182a21;
          color: white;
          text-align: center;
          padding: 50px 20px 35px;
        }
        .footer .logo { color: white; }
        .footer p {
          color: #c2ccc4;
          font-size: 13px;
        }
        .footer-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 23px;
          margin: 25px 0 30px;
          font-size: 14px;
        }
        .footer-socials {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 25px;
          padding: 25px 10px;
          border-top: 1px solid #ffffff20;
          border-bottom: 1px solid #ffffff20;
        }
        .footer-socials a,
        .social-coming-soon {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: white;
          font-size: 12px;
          font-weight: 600;
        }
        .footer-socials svg { width: 29px; height: 29px; }
        .footer-note { margin-top: 22px; }

        .floating-whatsapp {
          position: fixed;
          right: 18px;
          bottom: 18px;
          z-index: 120;
          width: 46px;
          height: 46px;
          min-width: 46px;
          max-width: 46px;
          border-radius: 50%;
          background: #20bd62;
          color: white;
          display: grid;
          place-items: center;
          box-shadow: 0 4px 12px #0003;
          padding: 0;
        }
        .floating-whatsapp svg { width: 25px; height: 25px; }

        @media (max-width: 1050px) {
          .tour-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 760px) {
          .header {
            min-height: 72px;
            padding: 10px 4%;
            gap: 8px;
          }
          .logo { font-size: 15px; }
          .menu-button { order: 3; }
          .whatsapp-button {
            margin-left: auto;
            padding: 8px 10px;
            font-size: 10px;
          }
          .navigation {
            left: 0;
            right: 0;
            width: 100%;
            border-radius: 0;
          }
          .hero {
            min-height: 540px;
            padding: 60px 7%;
          }
          .hero-gallery-button {
            right: 12px;
            top: auto;
            bottom: 14px;
            transform: none;
            width: 42px;
            height: 42px;
          }
          .hero-gallery-button:hover { transform: scale(1.04); }
          .hero-gallery-panel {
            right: 62px;
            top: auto;
            bottom: 14px;
            transform: none;
            grid-template-columns: repeat(3, 58px);
          }
          .hero-gallery-panel img {
            width: 58px;
            height: 58px;
          }
          .section { padding: 65px 6%; }
          .tour-grid,
          .team-grid,
          .why-grid,
          .destination-grid,
          .gallery-grid,
          .about {
            grid-template-columns: 1fr;
          }
          .tour-image { height: 250px; }
          .about img { height: 280px; }
          .destination { height: 230px; }
          .gallery-grid img { height: 240px; }
        }

        @media (max-width: 380px) {
          .logo { font-size: 12px; }
          .whatsapp-button {
            padding: 7px;
            font-size: 9px;
          }
          .menu-button { width: 42px; }
        }
      `}</style>
    </main>
  );
}
