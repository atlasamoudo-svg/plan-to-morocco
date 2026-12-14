"use client";

import { useState } from "react";
import Link from "next/link";

const WHATSAPP = "https://wa.me/212673785934";

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Z" />
    </svg>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo" onClick={closeMenu}>
          <span className="logo-main">PLAN TO MOROCCO</span>
          <span className="logo-sub">DISCOVER · EXPLORE · EXPERIENCE</span>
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

        <a className="ask-button" href={WHATSAPP} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          <span>ASK HASSAN</span>
        </a>
      </div>
    </header>
  );
}
