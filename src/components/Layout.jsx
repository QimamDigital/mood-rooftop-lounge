import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import MoodLogo from './MoodLogo';
import { VENUE } from '../data/content';

export function usePersistedLang() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('mood_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      try {
        window.localStorage.setItem('mood_lang', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return [lang, toggleLang];
}

export function SiteHeader({ t, lang, onToggleLang, activePage = 'home' }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const homeHref = activePage === 'home' ? '#top' : './index.html';
  const expHref = activePage === 'home' ? '#experience' : './index.html#experience';
  const menuHref = activePage === 'home' ? '#menu' : './index.html#menu';
  const eventsHref = activePage === 'home' ? '#events' : './index.html#events';
  const contactHref = './contact.html';

  return (
    <>
      <header className={`site-header ${scrolled || activePage !== 'home' ? 'solid' : ''}`}>
        <div className="container header-inner">
          <a href={homeHref} className="logo-link" aria-label="The Mood Rooftop Lounge">
            <MoodLogo compact />
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <a href={homeHref} className={activePage === 'home' ? 'active' : ''}>
              {t.nav.home}
            </a>
            <a href={expHref}>{t.nav.experience}</a>
            <a href={menuHref}>{t.nav.menu}</a>
            <a href={eventsHref}>{t.nav.events}</a>
            <a href={contactHref} className={activePage === 'contact' ? 'active' : ''}>
              {t.nav.contact}
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <Globe size={15} />
              <span>{t.nav.langSwitch}</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true">
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close Navigation"
          >
            <X size={20} />
          </button>

          <div className="mobile-nav-list">
            <a href={homeHref} onClick={() => setDrawerOpen(false)}>
              {t.nav.home}
            </a>
            <a href={expHref} onClick={() => setDrawerOpen(false)}>
              {t.nav.experience}
            </a>
            <a href={menuHref} onClick={() => setDrawerOpen(false)}>
              {t.nav.menu}
            </a>
            <a href={eventsHref} onClick={() => setDrawerOpen(false)}>
              {t.nav.events}
            </a>
            <a href={contactHref} onClick={() => setDrawerOpen(false)}>
              {t.nav.contact}
            </a>
          </div>

          <div className="mobile-drawer-meta">
            <span>{t.footer.address}</span>
            <span>{t.footer.hours}</span>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter({ t, activePage = 'home', showPhone = true }) {
  const homeHref = activePage === 'home' ? '#top' : './index.html';
  const expHref = activePage === 'home' ? '#experience' : './index.html#experience';
  const menuHref = activePage === 'home' ? '#menu' : './index.html#menu';
  const eventsHref = activePage === 'home' ? '#events' : './index.html#events';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div style={{ marginBottom: 16 }}>
              <MoodLogo />
            </div>
            <p className="footer-blurb">{t.footer.blurb}</p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.navTitle}</h4>
            <ul>
              <li>
                <a href={homeHref}>{t.nav.home}</a>
              </li>
              <li>
                <a href={expHref}>{t.nav.experience}</a>
              </li>
              <li>
                <a href={menuHref}>{t.nav.menu}</a>
              </li>
              <li>
                <a href={eventsHref}>{t.nav.events}</a>
              </li>
              <li>
                <a href="./contact.html">{t.nav.contact}</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.visitTitle}</h4>
            <p>{t.footer.address}</p>
            <p>{t.footer.hours}</p>
            {showPhone && (
              <p dir="ltr" style={{ display: 'inline-block' }}>
                <a href={`tel:+${VENUE.phoneRaw}`} className="footer-phone">
                  {VENUE.phoneDisplay}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>{t.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
