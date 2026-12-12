"use client";

import Link from "next/link";
import { useState } from "react";

const whatsapp = "https://wa.me/212673785934";

const tours = [
  {
    title: "Atlas Mountains Morocco",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    description: "Discover Berber villages and spectacular mountain landscapes.",
    href: "/atlas-mountains",
  },
  {
    title: "Sahara Desert Morocco",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000",
    description: "Experience golden dunes and unforgettable desert nights.",
    href: "/sahara-desert",
  },
  {
    title: "Marrakech Day Trips",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1000",
    description: "Explore Marrakech and the beautiful places around it.",
    href: "/marrakech-day-trips",
  },
  {
    title: "Trekking Mount Toubkal",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1000",
    description: "Discover the High Atlas and climb North Africa's highest peak.",
    href: "/trekking-mount-toubkal",
  },
];

const team = [
  {
    title: "Trip Coordination",
    description: "Organizing journeys and helping guests plan their Moroccan experience.",
  },
  {
    title: "Local Mountain Guides",
    description: "Local professionals sharing their knowledge of the Atlas Mountains.",
  },
  {
    title: "Transport Team",
    description: "Helping guests travel comfortably between destinations.",
  },
];

const faqs = [
  {
    q: "Are your tours private?",
    a: "We focus on private trips and tailor-made experiences.",
  },
  {
    q: "Can I customize my trip?",
    a: "Yes. Contact us and we can discuss your travel plans.",
  },
  {
    q: "How can I book?",
    a: "Send us your travel dates and plans through WhatsApp.",
  },
  {
    q: "Is transport included?",
    a: "Transport details depend on the selected tour.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="header">
        <Link href="/" className="logo" onClick={closeMenu}>
          PLAN <span>TO MOROCCO</span>
        </Link>

        <button
          className="menu-button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "navigation open" : "navigation"}>
          {[
            ["Home", "/"],
            ["Tours", "/tours"],
            ["Our Team", "/our-team"],
            ["About Us", "/about-us"],
            ["Blog", "/blog"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link key={href} href={href} onClick={closeMenu}>
              {label}
            </Link>
          ))}
        </nav>

        <a className="whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer">
          <span>◉</span> ASK HASSAN
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MOROCCO</p>
          <h1>Discover the Beauty of Morocco</h1>
          <p>
            Explore the Atlas Mountains, experience the Sahara Desert and
            discover the magic of Marrakech.
          </p>
          <a href={whatsapp} className="primary-button" target="_blank" rel="noreferrer">
            ASK HASSAN
          </a>
        </div>
      </section>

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
          {tours.map((tour) => (
            <Link href={tour.href} className="tour-card" key={tour.title}>
              <div className="tour-image">
                <img src={tour.image} alt={tour.title} />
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
        />
      </section>

      <section className="section team-section" id="team">
        <div className="section-heading">
          <p className="eyebrow">THE PEOPLE BEHIND YOUR JOURNEY</p>
          <h2>Our Team</h2>
          <p>
            Local knowledge, careful planning and warm Moroccan hospitality.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member) => (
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
          <div><h3>Local Knowledge</h3><p>Discover Morocco with local insight.</p></div>
          <div><h3>Private Experiences</h3><p>Journeys planned around your preferences.</p></div>
          <div><h3>Personal Support</h3><p>Direct communication when planning your trip.</p></div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="section-heading">
          <p className="eyebrow">MOMENTS IN MOROCCO</p>
          <h2>Our Gallery</h2>
        </div>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700" alt="Marrakech" />
          <img src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700" alt="Morocco desert" />
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700" alt="Mountains" />
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading">
          <p className="eyebrow">NEED TO KNOW</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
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
        <a href={whatsapp} className="primary-button" target="_blank" rel="noreferrer">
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
          <Link href="/tours">Tours</Link>
          <Link href="/our-team">Our Team</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <a href="https://www.instagram.com/atlas_mountains_visit/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <p>© {new Date().getFullYear()} Plan to Morocco. All rights reserved.</p>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        ◉
      </a>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; color: #242820; font-family: Arial, sans-serif; }
        a { text-decoration: none; color: inherit; }
        .header { min-height: 82px; padding: 16px 5%; display: flex; align-items: center; justify-content: space-between; gap: 25px; background: white; position: sticky; top: 0; z-index: 50; box-shadow: 0 2px 15px #0000000c; }
        .logo { font-weight: 900; font-size: 19px; letter-spacing: 1px; color: #253d30; white-space: nowrap; }
        .logo span { color: #b67a40; }
        .navigation { display: flex; align-items: center; gap: 25px; font-size: 14px; font-weight: 600; }
        .navigation a:hover, .footer a:hover { color: #b67a40; }
        .menu-button { display: none; border: 0; background: transparent; padding: 8px; cursor: pointer; }
        .menu-button span { display: block; width: 25px; height: 2px; background: #253d30; margin: 5px; }
        .whatsapp-button, .primary-button { background: #238b50; color: white; padding: 14px 21px; border-radius: 5px; font-weight: 700; font-size: 13px; display: inline-flex; gap: 8px; align-items: center; }
        .hero { min-height: 620px; display: flex; align-items: center; padding: 80px 9%; color: white; background: linear-gradient(90deg,#101b18c9,#101b1830),url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000") center/cover; }
        .hero-content { max-width: 650px; }
        .hero h1 { font-size: clamp(42px,6vw,75px); line-height: 1.08; margin: 15px 0; }
        .hero-content > p:not(.eyebrow) { font-size: 18px; line-height: 1.8; max-width: 570px; margin-bottom: 30px; }
        .eyebrow { color: #bd874d; font-size: 12px; font-weight: 800; letter-spacing: 2px; }
        .section { padding: 85px 7%; }
        .intro, .section-heading { text-align: center; max-width: 760px; margin: auto; }
        .section h2, .section-heading h2, .contact-section h2 { font-size: clamp(30px,4vw,44px); margin: 12px 0; color: #263b30; }
        .intro > p:last-child, .section-heading > p:last-child { color: #73786f; line-height: 1.8; }
        .tours-section, .team-section, .gallery-section { background: #f7f7f3; }
        .tour-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 22px; margin-top: 45px; }
        .tour-card { background: white; border-radius: 9px; overflow: hidden; box-shadow: 0 8px 28px #0000000b; transition: transform .25s; }
        .tour-card:hover { transform: translateY(-6px); }
        .tour-image { height: 230px; overflow: hidden; }
        .tour-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
        .tour-card:hover img { transform: scale(1.05); }
        .tour-info { padding: 20px; }
        .tour-info h3, .team-card h3 { color: #293d30; font-size: 19px; }
        .tour-info p, .team-card p { color: #747970; line-height: 1.7; font-size: 14px; }
        .tour-info span, .text-link { color: #b67a40; font-weight: 700; font-size: 13px; }
        .about { display: grid; grid-template-columns: 1fr 1fr; gap: 55px; align-items: center; }
        .about p { line-height: 1.9; color: #70766e; }
        .about img { width: 100%; height: 390px; object-fit: cover; border-radius: 9px; }
        .team-grid, .why-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; margin-top: 40px; }
        .team-card { text-align: center; padding: 30px 22px; background: white; border-radius: 8px; }
        .team-placeholder { width: 100px; height: 100px; border-radius: 50%; display: grid; place-items: center; background: #e9eee7; color: #b67a40; font-size: 35px; margin: auto; }
        .destination-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; margin-top: 35px; }
        .destination { height: 270px; display: flex; align-items: end; padding: 25px; color: white; font-size: 25px; font-weight: 800; border-radius: 8px; background-position: center; background-size: cover; }
        .marrakech { background-image: linear-gradient(0deg,#0009,transparent),url("https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=900"); }
        .atlas { background-image: linear-gradient(0deg,#0009,transparent),url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"); }
        .sahara { background-image: linear-gradient(0deg,#0009,transparent),url("https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"); }
        .why-section { text-align: center; }
        .why-grid > div { padding: 25px; background: #f7f7f3; border-radius: 8px; }
        .why-grid p { color: #73786f; line-height: 1.7; }
        .gallery-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 15px; margin-top: 35px; }
        .gallery-grid img { width: 100%; height: 270px; object-fit: cover; border-radius: 8px; }
        .faq-list { max-width: 800px; margin: 35px auto 0; }
        .faq-list details { padding: 20px; border-bottom: 1px solid #e5e5df; }
        .faq-list summary { cursor: pointer; font-weight: 700; color: #293d30; }
        .faq-list details p { color: #70766e; line-height: 1.7; }
        .contact-section { text-align: center; padding: 85px 20px; background: #263d30; color: white; }
        .contact-section h2 { color: white; }
        .contact-section > p:not(.eyebrow) { color: #e0e6df; }
        .contact-email { margin-top: 25px; }
        .footer { background: #182a21; color: white; text-align: center; padding: 45px 20px; }
        .footer .logo { color: white; }
        .footer p { color: #c2ccc4; font-size: 13px; }
        .footer-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 23px; margin: 25px 0; font-size: 14px; }
        .floating-whatsapp { position: fixed; right: 22px; bottom: 22px; z-index: 60; width: 57px; height: 57px; border-radius: 50%; background: #20bd62; color: white; display: grid; place-items: center; font-size: 27px; box-shadow: 0 5px 18px #0003; }
        @media(max-width:1050px) { .navigation { gap: 13px; font-size: 13px; } .tour-grid { grid-template-columns: repeat(2,1fr); } }
        @media(max-width:760px) {
          .header { min-height: 72px; flex-wrap: wrap; gap: 10px; }
          .menu-button { display: block; order: 3; }
          .whatsapp-button { margin-left: auto; padding: 11px 13px; font-size: 11px; }
          .navigation { display: none; order: 4; width: 100%; flex-direction: column; align-items: stretch; gap: 0; background: white; }
          .navigation.open { display: flex; }
          .navigation a { padding: 14px 5px; border-top: 1px solid #eee; }
          .hero { min-height: 540px; padding: 60px 7%; }
          .section { padding: 65px 6%; }
          .tour-grid, .team-grid, .why-grid, .destination-grid, .gallery-grid, .about { grid-template-columns: 1fr; }
          .tour-image { height: 250px; }
          .about img { height: 280px; }
          .destination { height: 230px; }
          .gallery-grid img { height: 240px; }
        }
      `}</style>
    </main>
  );
}
