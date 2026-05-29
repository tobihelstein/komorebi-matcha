"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" className="logo-text footer-logo">
              KOMOREBI<span className="logo-dot"></span>
            </a>
            <p>
              Přinášíme vám čistý zen z lístků nejkvalitnějšího obřadního matcha čaje, ručně sbíraného a mletého na kamenných mlýnech v japonském Uji v Kjótu.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
                📸
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Facebook">
                👥
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="TikTok">
                🎵
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Odkazy</h4>
            <ul className="footer-links">
              <li><a href="#quiz">Matcha Kvíz</a></li>
              <li><a href="#menu">Naše Menu</a></li>
              <li><a href="#whisk">Šlehač Matchy</a></li>
              <li><a href="#academy">Akademie</a></li>
              <li><a href="#ceremony">Čajový Obřad</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Otevírací Doba</h4>
            <ul className="footer-links" style={{ color: "var(--text-muted-light)" }}>
              <li style={{ fontSize: "0.95rem" }}>
                <strong style={{ color: "var(--gold-accent)" }}>Pondělí - Pátek</strong><br />
                08:00 - 20:00
              </li>
              <li style={{ fontSize: "0.95rem" }}>
                <strong style={{ color: "var(--gold-accent)" }}>Sobota - Neděle</strong><br />
                09:00 - 21:00
              </li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-title">Matcha Newsletter</h4>
            <p>Přihlaste se k odběru receptů, exkluzivních nabídek a rituálů.</p>
            
            <form onSubmit={handleSubmit} className="newsletter-form">
              {subscribed ? (
                <div style={{ color: "var(--gold-accent)", fontSize: "0.9rem", fontWeight: "600", padding: "0.5rem 0" }}>
                  ✓ Děkujeme! Byli jste přihlášeni.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    placeholder="Váš e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="newsletter-input"
                  />
                  <button type="submit" className="newsletter-btn" aria-label="Odeslat">
                    ➔
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Komorebi Matcha Bar. Všechna práva vyhrazena.
          </div>
          <div className="footer-bottom-links">
            <a href="#privacy">Ochrana soukromí</a>
            <a href="#terms">Všeobecné podmínky</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
