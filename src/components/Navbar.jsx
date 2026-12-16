import React, { useEffect, useState } from 'react';
import { Globe, Menu, X, CalendarCheck } from 'lucide-react';

export default function Navbar({ t, lang, onToggleLang, onOpenReserve }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#experience', label: t.nav.experience },
    { href: '#menu', label: t.nav.menu },
    { href: '#nights', label: t.nav.nights },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#visit', label: t.nav.visit },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand-mark" aria-label="MOOD Rooftop Lounge">
            <span className="brand-word">{t.brand.name}</span>
            <span className="brand-sub">{t.brand.sub}</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <Globe size={15} />
              <span>{t.nav.langSwitch}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary nav-reserve-desktop"
              onClick={() => onOpenReserve()}
            >
              <CalendarCheck size={16} />
              <span>{t.nav.reserve}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-panel" role="dialog" aria-modal="true">
          <button
            type="button"
            className="mobile-nav-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>

          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link font-display"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setMobileOpen(false);
              onOpenReserve();
            }}
          >
            <CalendarCheck size={17} />
            <span>{t.nav.reserve}</span>
          </button>
        </div>
      )}
    </>
  );
}
