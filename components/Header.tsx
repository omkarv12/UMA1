"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
 {/*import { useLanguage } from "@/context/LanguageContext";*/}



const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#uma-section" },
  { label: "Programs", href: "/programs" },
  { label: "Team", href: "#people" },
  { label: "Applying to UMA", href: "/apply" },
  { label: "Participating Institutes", href: "/institutes" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  /*const [language, setLanguage] = useState();*/
  const [fontSize, setFontSize] = useState("A");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="uba-header">

      {/* ── MARQUEE ── */}
      <div className="uba-marquee">
        <div className="uba-marquee-track">
          {[0, 1].map((i) => (
            <span className="uba-marquee-item" key={i}>
              <img src="/uba-logo.png" alt="" className="marquee-logo" />
              "आपले प्रश्न, आपले विज्ञान — स्थानिक समस्यांपासून जागतिक उपायांपर्यंत,
              संशोधन, तंत्रज्ञान आणि लोकसहभागातून समाज परिवर्तन घडवणे."
              &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;
              Unnat Maharashtra Abhiyan — Bridging universities with rural communities
              for development-linked learning.
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── TOP BAR ── */}
      <div className="uba-topbar">
        <div className="uba-top-left">
          <span className="uba-badge">Latest Updates</span>
          <a href="#" className="uba-top-link">UBA Brochure</a>
          <span className="uba-divider" />
          <a href="#" className="uba-top-link">Newsletter</a>
          <a href="#" className="uba-top-link">Downloads</a>
        </div>

        <div className="uba-top-right">
          <div className="uba-socials">
            {["f", "𝕏", "in", "▶", "📷"].map((icon, i) => (
              <a href="#" key={i} className="uba-social-icon" aria-label={icon}>
                {icon}
              </a>
            ))}
          </div>
          <span className="uba-divider" />
        <select
  className="uba-select"
  value={language}
  onChange={(e) => {
    const val = e.target.value;
    setLanguage(val);

    const lang = val === "Hindi" ? "hi" : val === "Marathi" ? "mr" : "en";

    if (lang === "en") {
      // Reset to English — clear the cookie
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + window.location.hostname;
    } else {
      // Set language cookie
      document.cookie = `googtrans=/en/${lang}`;
    }

    // Reload page to apply translation
    window.location.reload();
  }}
>
  <option>English</option>
  <option>Hindi</option>
  <option>Marathi</option>
</select>
          <span className="uba-divider" />
          <div className="uba-font-btns">
            {["A-", "A", "A+"].map((size) => (
              <button
                key={size}
                className={`uba-fs-btn${fontSize === size ? " active" : ""}`}
                onClick={() => {
  setFontSize(size);
  const root = document.documentElement;
  if (size === "A-") root.style.fontSize = "14px";
  if (size === "A")  root.style.fontSize = "16px";
  if (size === "A+") root.style.fontSize = "18px";
}}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN BRAND ── */}
      <div className="uba-main">
        {/* Left logos */}
        <div className="uba-left">
          <Image src="/iitb.png" alt="IIT Bombay" width={100} height={100} className="uba-logo" />
          <Image src="/ctara.jpg" alt="CTARA" width={100} height={100} className="uba-logo" />
        </div>



       {/* Center title */}
<div className="uba-title">
  <p className="uba-since">Since 2016 &nbsp;·&nbsp; Govt. of Maharashtra &amp; IIT Bombay</p>
  <h1 className="uba-h1">Unnat Maharashtra Abhiyan</h1>
  <p className="uba-h1-marathi">उन्नत महाराष्ट्र अभियान</p>
  <p className="uba-tagline">
  A program of the Dept. of Higher &amp; Technical Education, Govt. of Maharashtra, implemented by IIT Bombay.
</p>
  
</div>

        {/* Right logos + CTA */}
        <div className="uba-right">
          <Image src="/dte.png" alt="DTE" width={100} height={100} className="uba-logo" />
          <Image src="/Seal_of_Maharashtra.svg" alt="Maharashtra Seal" width={100} height={100} className="uba-logo" />
          <Link href="/register">
            <button className="uba-btn">REGISTRATION</button>
          </Link>
        </div>
        </div>
      

      {/* ── NAVBAR ── */}
      <nav className="uba-nav">
        <div className="uba-nav-inner">
          {/* Mobile toggle */}
          <button
            className="uba-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>

          <ul className={`uba-nav-links${menuOpen ? " open" : ""}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="uba-nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button className="uba-search-btn" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </button>
        </div>
      </nav>

    </header>
  );
}
