import React, { useEffect, useState } from 'react';
import { Globe, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTENT, VENUE } from './data/content';
import MoodLogo from './components/MoodLogo';
import GalleryCarousel from './components/GalleryCarousel';

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { items, index }

  // Contact form state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestDate, setGuestDate] = useState(getTodayIso());
  const [guestTime, setGuestTime] = useState('9:00 PM');
  const [guestCount, setGuestCount] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [waLink, setWaLink] = useState('');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'THE MOOD — روفتوب لاونج | أم أذينة، عمّان'
        : 'THE MOOD — Rooftop Lounge | Um Uthaina, Amman';
    setGuestCount(CONTENT[lang].contact.guestOptions[1]);
  }, [lang]);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const openLightbox = (items, index = 0) => {
    setLightbox({ items, index });
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const lines =
      lang === 'ar'
        ? [
            'مرحباً فريق The Mood Rooftop Lounge، أود حجز طاولة:',
            `الاسم: ${guestName}`,
            `الهاتف: ${guestPhone}`,
            `التاريخ: ${guestDate} — ${guestTime}`,
            `عدد الأشخاص: ${guestCount}`,
            guestNotes ? `ملاحظات: ${guestNotes}` : null,
          ]
        : [
            'Hello The Mood Rooftop Lounge, I would like to request a reservation:',
            `Name: ${guestName}`,
            `Phone: ${guestPhone}`,
            `Date: ${guestDate} at ${guestTime}`,
            `Guests: ${guestCount}`,
            guestNotes ? `Notes: ${guestNotes}` : null,
          ];

    const url = `https://wa.me/${VENUE.phoneRaw}?text=${encodeURIComponent(
      lines.filter(Boolean).join('\n')
    )}`;
    setWaLink(url);
  };

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo-link" aria-label="The Mood Rooftop Lounge Home">
            <MoodLogo compact />
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <a href="#top">{t.nav.home}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#menu">{t.nav.menu}</a>
            <a href="#events">{t.nav.events}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <Globe size={15} />
              <span>{t.nav.langSwitch}</span>
            </button>

            <a href="#contact" className="btn btn-primary header-cta">
              {t.nav.reserve}
            </a>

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
            <a href="#top" onClick={() => setDrawerOpen(false)}>
              {t.nav.home}
            </a>
            <a href="#experience" onClick={() => setDrawerOpen(false)}>
              {t.nav.experience}
            </a>
            <a href="#menu" onClick={() => setDrawerOpen(false)}>
              {t.nav.menu}
            </a>
            <a href="#events" onClick={() => setDrawerOpen(false)}>
              {t.nav.events}
            </a>
            <a href="#contact" onClick={() => setDrawerOpen(false)}>
              {t.nav.contact}
            </a>
          </div>

          <div className="mobile-drawer-meta">
            <span>Um Uthaina · Shatt Al-Arab St. 20</span>
            <span dir="ltr">{VENUE.phoneDisplay}</span>
          </div>
        </div>
      )}

      <main id="top">
        {/* Editorial Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <h1>
                {t.hero.title1}
                <br />
                <em>{t.hero.title2}</em>
              </h1>
              <p className="hero-lead">{t.hero.lead}</p>
              <div className="hero-actions">
                <a href="#menu" className="btn btn-primary">
                  {t.hero.ctaPrimary}
                </a>
                <a href="#contact" className="btn btn-ghost">
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </div>

            <figure>
              <div
                className="hero-frame"
                onClick={() =>
                  openLightbox([
                    {
                      src: './assets/hero-dining-toast.jpg',
                      title: t.hero.imgTitle,
                      desc: t.hero.imgDesc,
                    },
                  ])
                }
              >
                <img
                  src="./assets/hero-dining-toast.jpg"
                  alt="Evening dining and toast at The Mood Rooftop Lounge"
                />
              </div>
              <figcaption className="hero-caption">
                <span>{t.hero.captionLeft}</span>
                <span>{t.hero.captionRight}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Minimal 3-Column Info Strip */}
        <section className="info-strip" aria-label="Venue Information">
          <div className="container info-strip-grid">
            {t.info.map((cell) => (
              <div key={cell.label} className="info-cell">
                <div className="info-label">{cell.label}</div>
                <div className="info-value" dir={cell.isPhone ? 'ltr' : undefined}>
                  {cell.isPhone ? (
                    <a href={`tel:+${VENUE.phoneRaw}`}>{cell.value}</a>
                  ) : (
                    cell.value
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The Experience */}
        <section className="section" id="experience">
          <div className="container experience-grid">
            <div className="editorial-text">
              <h2>{t.experience.title}</h2>
              <p>{t.experience.body}</p>

              <div className="editorial-pillars">
                {t.experience.pillars.map((pillar) => (
                  <div key={pillar.title} className="pillar-row">
                    <span>{pillar.title}</span>
                    <small>{pillar.note}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="experience-visuals">
              <div
                className="exp-photo-card"
                onClick={() =>
                  openLightbox(
                    [
                      {
                        src: './assets/mood-board-fries.jpg',
                        title: t.experience.photo1Title,
                        desc: t.experience.photo1Desc,
                      },
                      {
                        src: './assets/drink-emerald-goblet.jpg',
                        title: t.experience.photo2Title,
                        desc: t.experience.photo2Desc,
                      },
                    ],
                    0
                  )
                }
              >
                <img
                  src="./assets/mood-board-fries.jpg"
                  alt="Crispy bites and fries on wooden MOOD board"
                  loading="lazy"
                />
              </div>

              <div
                className="exp-photo-card"
                onClick={() =>
                  openLightbox(
                    [
                      {
                        src: './assets/mood-board-fries.jpg',
                        title: t.experience.photo1Title,
                        desc: t.experience.photo1Desc,
                      },
                      {
                        src: './assets/drink-emerald-goblet.jpg',
                        title: t.experience.photo2Title,
                        desc: t.experience.photo2Desc,
                      },
                    ],
                    1
                  )
                }
              >
                <img
                  src="./assets/drink-emerald-goblet.jpg"
                  alt="Emerald signature cocktail at The Mood Rooftop Lounge"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Kitchen & Bar Interactive Gallery Carousel */}
        <GalleryCarousel t={t} lang={lang} onOpenLightbox={openLightbox} />

        {/* Featured Event */}
        <section className="section event-section" id="events">
          <div className="container event-grid">
            <div
              className="event-poster-wrap"
              onClick={() =>
                openLightbox([
                  {
                    src: './assets/event-christmas-night.jpg',
                    title: t.event.posterTitle,
                    desc: t.event.posterDesc,
                  },
                ])
              }
            >
              <img
                src="./assets/event-christmas-night.jpg"
                alt="Christmas Night Friday 25 Dec 2026 at The Mood Rooftop Lounge"
                loading="lazy"
              />
            </div>

            <div className="event-details">
              <h2>{t.event.title}</h2>
              <p>{t.event.desc}</p>

              <div className="event-facts">
                {t.event.facts.map((fact) => (
                  <div key={fact.label} className="event-fact-row">
                    <span>{fact.label}</span>
                    <strong dir={fact.isPhone ? 'ltr' : undefined}>
                      {fact.isPhone ? (
                        <a href={`tel:+${VENUE.phoneRaw}`}>{fact.value}</a>
                      ) : (
                        fact.value
                      )}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  {t.event.ctaPrimary}
                </a>
                <a href={`tel:+${VENUE.phoneRaw}`} className="btn btn-ghost" dir="ltr">
                  {t.event.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Reservations */}
        <section className="section" id="contact">
          <div className="container contact-grid">
            <div>
              <h2 className="contact-heading">{t.contact.title}</h2>
              <p className="section-sub">{t.contact.subtitle}</p>

              <div className="contact-list">
                {t.contact.rows.map((row) => (
                  <div key={row.label} className="contact-row">
                    <div className="contact-row-label">{row.label}</div>
                    <div
                      className="contact-row-val"
                      dir={row.isPhone ? 'ltr' : undefined}
                    >
                      {row.isPhone ? (
                        <a href={`tel:+${VENUE.phoneRaw}`}>{row.val}</a>
                      ) : (
                        row.val
                      )}
                    </div>
                    <div className="contact-row-sub">{row.sub}</div>
                  </div>
                ))}
              </div>

              <div className="contact-quick-btns">
                <a href={`tel:+${VENUE.phoneRaw}`} className="btn btn-primary">
                  {t.contact.callBtn}
                </a>
                <a
                  href={`https://wa.me/${VENUE.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  {t.contact.waBtn}
                </a>
                <a
                  href={VENUE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  {t.contact.mapBtn}
                </a>
              </div>
            </div>

            <div className="contact-form-panel">
              <h3>{t.contact.formTitle}</h3>
              <p>{t.contact.formSub}</p>

              <form onSubmit={handleInquirySubmit}>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="guestName">{t.contact.nameLabel}</label>
                    <input
                      id="guestName"
                      type="text"
                      placeholder={t.contact.namePlaceholder}
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="guestPhone">{t.contact.phoneLabel}</label>
                    <input
                      id="guestPhone"
                      type="tel"
                      placeholder={t.contact.phonePlaceholder}
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="guestDate">{t.contact.dateLabel}</label>
                    <input
                      id="guestDate"
                      type="date"
                      value={guestDate}
                      min={getTodayIso()}
                      onChange={(e) => setGuestDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="guestTime">{t.contact.timeLabel}</label>
                    <select
                      id="guestTime"
                      value={guestTime}
                      onChange={(e) => setGuestTime(e.target.value)}
                    >
                      <option>2:00 PM</option>
                      <option>5:00 PM</option>
                      <option>7:30 PM</option>
                      <option>9:00 PM</option>
                      <option>10:30 PM</option>
                    </select>
                  </div>

                  <div className="field full">
                    <label htmlFor="guestCount">{t.contact.guestsLabel}</label>
                    <select
                      id="guestCount"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                    >
                      {t.contact.guestOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="field full">
                    <label htmlFor="guestNotes">{t.contact.notesLabel}</label>
                    <textarea
                      id="guestNotes"
                      rows="3"
                      placeholder={t.contact.notesPlaceholder}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 20 }}
                >
                  {t.contact.submitBtn}
                </button>

                {waLink && (
                  <div className="form-status">
                    <strong>
                      {t.contact.readyTitle} {guestName}.
                    </strong>
                    <p style={{ margin: '6px 0 14px', color: 'var(--ink-muted)' }}>
                      {t.contact.readySub}
                    </p>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ minHeight: 40, padding: '8px 18px' }}
                    >
                      {t.contact.sendWaBtn}
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div style={{ marginBottom: 16 }}>
                <MoodLogo />
              </div>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--ink-muted)',
                  maxWidth: 300,
                  fontWeight: 300,
                }}
              >
                {t.footer.blurb}
              </p>
            </div>

            <div className="footer-col">
              <h4>{t.footer.navTitle}</h4>
              <ul>
                <li>
                  <a href="#top">{t.nav.home}</a>
                </li>
                <li>
                  <a href="#experience">{t.nav.experience}</a>
                </li>
                <li>
                  <a href="#menu">{t.nav.menu}</a>
                </li>
                <li>
                  <a href="#events">{t.nav.events}</a>
                </li>
                <li>
                  <a href="#contact">{t.nav.contact}</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>{t.footer.visitTitle}</h4>
              <p>{t.info[0].value}</p>
              <p>{t.info[1].value}</p>
              <p dir="ltr" style={{ display: 'inline-block' }}>
                <a href={`tel:+${VENUE.phoneRaw}`} style={{ color: 'var(--accent-light)' }}>
                  {VENUE.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.rights}</span>
            <span>{t.footer.credit}</span>
          </div>
        </div>
      </footer>

      {activeLightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close Preview"
          >
            <X size={20} />
          </button>

          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index - 1 + prev.items.length) % prev.items.length,
                  }));
                }}
                aria-label="Previous Photo"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index + 1) % prev.items.length,
                  }));
                }}
                aria-label="Next Photo"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={activeLightboxItem.src} alt={activeLightboxItem.title} />
            <div className="lightbox-caption">
              <strong>{activeLightboxItem.title}</strong>
              <span>{activeLightboxItem.desc}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
