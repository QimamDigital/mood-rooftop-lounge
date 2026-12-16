import React, { useEffect, useRef, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import MoodLogo from './MoodLogo';
import { VENUE } from '../data/content';

const HOME_SECTIONS = ['top', 'experience', 'menu', 'events'];
const STICKY_OFFSET = 88; // 78px header + 10px breathing gap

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

function getInitialSection(activePage) {
  if (activePage !== 'home') return activePage;
  const hash = window.location.hash.replace('#', '');
  if (HOME_SECTIONS.includes(hash)) return hash;
  return 'top';
}

export function SiteHeader({ t, lang, onToggleLang, activePage = 'home' }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState(() => getInitialSection(activePage));

  // Lock scroll-spy briefly while a click-triggered smooth scroll is animating
  const scrollLockUntilRef = useRef(0);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    setActiveNav(getInitialSection(activePage));
  }, [activePage]);

  useEffect(() => {
    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 30);

      if (activePage !== 'home') return;
      if (Date.now() < scrollLockUntilRef.current) return;

      // Near top of page -> Home
      if (y < 120) {
        setActiveNav('top');
        return;
      }

      // Near bottom of document -> last section (Events)
      const docBottom = window.innerHeight + y;
      const docHeight = document.documentElement.scrollHeight;
      if (docBottom >= docHeight - 36) {
        setActiveNav('events');
        return;
      }

      // Activation probe line sits below the sticky header inside upper viewport
      const probeY = y + STICKY_OFFSET + 90;
      let current = 'top';

      for (const id of HOME_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const elTop = el.getBoundingClientRect().top + y;
        if (probeY >= elTop) {
          current = id;
        }
      }

      setActiveNav(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActiveSection);
      }
    };

    const onScrollEnd = () => {
      // Release lock slightly early if browser signals smooth scroll finished
      if (Date.now() < scrollLockUntilRef.current) {
        scrollLockUntilRef.current = 0;
      }
    };

    const onManualScrollIntent = () => {
      if (Date.now() < scrollLockUntilRef.current) {
        scrollLockUntilRef.current = 0;
      }
    };

    const onHashChange = () => {
      if (activePage !== 'home') return;
      const hash = window.location.hash.replace('#', '');
      if (HOME_SECTIONS.includes(hash)) {
        setActiveNav(hash);
      }
    };

    computeActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('wheel', onManualScrollIntent, { passive: true });
    window.addEventListener('touchstart', onManualScrollIntent, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('wheel', onManualScrollIntent);
      window.removeEventListener('touchstart', onManualScrollIntent);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [activePage]);

  const handleSectionClick = (e, sectionId) => {
    if (activePage !== 'home') return; // allow normal navigation from contact.html

    e.preventDefault();
    setDrawerOpen(false);
    setActiveNav(sectionId);

    // Lock scroll-spy while smooth-scrolling so underline never flickers through intermediate sections
    scrollLockUntilRef.current = Date.now() + 900;
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      scrollLockUntilRef.current = 0;
    }, 950);

    if (sectionId === 'top') {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      window.history.replaceState(null, '', `#${sectionId}`);
      const headerEl = document.querySelector('.site-header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 78;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - (headerHeight + 12);
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  };

  const navItems = [
    {
      id: 'top',
      label: t.nav.home,
      href: activePage === 'home' ? '#top' : './index.html',
      isSection: true,
    },
    {
      id: 'experience',
      label: t.nav.experience,
      href: activePage === 'home' ? '#experience' : './index.html#experience',
      isSection: true,
    },
    {
      id: 'menu',
      label: t.nav.menu,
      href: activePage === 'home' ? '#menu' : './index.html#menu',
      isSection: true,
    },
    {
      id: 'events',
      label: t.nav.events,
      href: activePage === 'home' ? '#events' : './index.html#events',
      isSection: true,
    },
    {
      id: 'contact',
      label: t.nav.contact,
      href: './contact.html',
      isSection: false,
    },
  ];

  return (
    <>
      <header className={`site-header ${scrolled || activePage !== 'home' ? 'solid' : ''}`}>
        <div className="container header-inner">
          <a
            href={activePage === 'home' ? '#top' : './index.html'}
            className="logo-link"
            aria-label="The Mood Rooftop Lounge"
            onClick={(e) => handleSectionClick(e, 'top')}
          >
            <MoodLogo compact />
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive =
                activePage === 'contact'
                  ? item.id === 'contact'
                  : activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={
                    item.isSection
                      ? (e) => handleSectionClick(e, item.id)
                      : undefined
                  }
                >
                  {item.label}
                </a>
              );
            })}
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
            {navItems.map((item) => {
              const isActive =
                activePage === 'contact'
                  ? item.id === 'contact'
                  : activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  onClick={
                    item.isSection && activePage === 'home'
                      ? (e) => handleSectionClick(e, item.id)
                      : () => setDrawerOpen(false)
                  }
                >
                  {item.label}
                </a>
              );
            })}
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
