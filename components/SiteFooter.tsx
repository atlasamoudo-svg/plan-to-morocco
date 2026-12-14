import Link from "next/link";

const WHATSAPP = "https://wa.me/212673785934";
const EMAIL = "info@plantomorocco.com";

const GOOGLE_BUSINESS =
  "https://maps.app.goo.gl/NQynAcUjAEYVRiCW7?g_st=ac";

const TRIPADVISOR =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d21510004-Reviews-Https_plantomorocco_com-Marrakech_Marrakech_Safi.html";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Z" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <>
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
              Instagram
            </a>
            <a href={GOOGLE_BUSINESS} target="_blank" rel="noreferrer">
              Google
            </a>
            <a href={TRIPADVISOR} target="_blank" rel="noreferrer">
              Tripadvisor
            </a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">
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
        aria-label="Contact us on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
