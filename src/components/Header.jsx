"use client";

import React, { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`header-nav ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          <a href="#hero" className="logo-text">
            KOMOREBI<span className="logo-dot"></span>
          </a>

          <ul className="nav-links">
            <li><a href="#quiz">Matcha Kvíz</a></li>
            <li><a href="#menu">Naše Menu</a></li>
            <li><a href="#whisk">Šlehač Matchy</a></li>
            <li><a href="#academy">Matcha Akademie</a></li>
            <li><a href="#ceremony">Čajový Obřad</a></li>
          </ul>

          <div className="header-actions">
            <a href="#ceremony" className="btn btn-primary" style={{ padding: "0.6rem 1.5rem", fontSize: "0.85rem" }}>
              Rezervovat Stůl
            </a>
          </div>

          <button 
            className="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <a href="#hero" className="logo-text" onClick={() => setMobileMenuOpen(false)}>
                KOMOREBI<span className="logo-dot"></span>
              </a>
              <button className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)}>✕</button>
            </div>
            <ul className="mobile-nav-links">
              <li>
                <a href="#quiz" onClick={() => setMobileMenuOpen(false)}>Matcha Kvíz</a>
              </li>
              <li>
                <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Naše Menu</a>
              </li>
              <li>
                <a href="#whisk" onClick={() => setMobileMenuOpen(false)}>Šlehač Matchy</a>
              </li>
              <li>
                <a href="#academy" onClick={() => setMobileMenuOpen(false)}>Matcha Akademie</a>
              </li>
              <li>
                <a href="#ceremony" onClick={() => setMobileMenuOpen(false)}>Čajový Obřad</a>
              </li>
            </ul>
            <div className="mobile-menu-footer">
              <a href="#ceremony" className="btn btn-primary w-full" onClick={() => setMobileMenuOpen(false)}>
                Rezervovat Obřad
              </a>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(11, 34, 22, 0.4);
          backdrop-filter: blur(8px);
          z-index: 1200;
          display: flex;
          justify-content: flex-end;
          animation: fade-in 0.3s ease;
        }

        .mobile-menu-drawer {
          width: 80%;
          max-width: 360px;
          height: 100%;
          background-color: var(--cream-warm);
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          box-shadow: -10px 0 40px rgba(0,0,0,0.1);
          animation: slide-left 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3.5rem;
        }

        .mobile-menu-close {
          background: transparent;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--forest-deep);
        }

        .mobile-nav-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .mobile-nav-links a {
          text-decoration: none;
          font-family: var(--font-playfair), serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--forest-deep);
          transition: color 0.3s;
          display: block;
        }

        .mobile-nav-links a:hover {
          color: var(--leaf-emerald);
        }

        .mobile-menu-footer {
          margin-top: auto;
          border-top: 1px solid rgba(var(--forest-deep-raw), 0.08);
          padding-top: 2rem;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}
