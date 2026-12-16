import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTENT } from './data/content';
import { SiteFooter, SiteHeader, usePersistedLang } from './components/Layout';
import GalleryCarousel from './components/GalleryCarousel';

export default function App() {
  const [lang, toggleLang] = usePersistedLang();
  const [lightbox, setLightbox] = useState(null);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'THE MOOD — روفتوب لاونج | أم أذينة، عمّان'
        : 'THE MOOD — Rooftop Lounge | Amman';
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

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <>
      <SiteHeader t={t} lang={lang} onToggleLang={toggleLang} activePage="home" />

      <main id="top">
        {/* Full-Bleed Opening Picture Hero with Overlaid Buttons */}
        <section className="hero-fullbleed">
          <div className="hero-media-bg">
            <img
              src="./assets/hero-dining-toast.jpg"
              alt="Evening dining and toast at The Mood Rooftop Lounge"
            />
            <div className="hero-media-scrim" />
          </div>

          <div className="container hero-overlay-content">
            <h1>
              {t.hero.title1}
              <br />
              <em>{t.hero.title2}</em>
            </h1>
            <p className="hero-lead">{t.hero.lead}</p>
            <div className="hero-actions">
              <a href="./contact.html" className="btn btn-primary">
                {t.hero.ctaPrimary}
              </a>
              <a href="#menu" className="btn btn-ghost">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* About / Experience */}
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

        {/* Kitchen & Bar Carousel */}
        <GalleryCarousel t={t} lang={lang} onOpenLightbox={openLightbox} />

        {/* Featured Event with Refined Architectural Border Grid */}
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

              <div className="event-spec-grid">
                {t.event.facts.map((fact) => (
                  <div key={fact.label} className="event-spec-cell">
                    <span className="event-spec-label">{fact.label}</span>
                    <strong className="event-spec-value">{fact.value}</strong>
                  </div>
                ))}
              </div>

              <a href="./contact.html" className="btn btn-primary">
                {t.event.ctaPrimary}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter t={t} activePage="home" showPhone />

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
