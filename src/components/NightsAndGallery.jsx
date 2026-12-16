import React, { useEffect, useState } from 'react';
import { Calendar, Music, X, Check, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/content';

export default function NightsAndGallery({ t, onOpenReserve }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  return (
    <>
      <section id="nights" className="section">
        <div className="container">
          <p className="eyebrow">{t.nights.eyebrow}</p>
          <h2 className="section-title font-display">{t.nights.title}</h2>
          <p className="section-subtitle">{t.nights.subtitle}</p>

          <div className="events-grid">
            {t.nights.events.map((ev) => (
              <article key={ev.title} className="event-card">
                <div>
                  <div className="event-top">
                    <span className="event-day">{ev.day}</span>
                    <span className="event-highlight">{ev.highlight}</span>
                  </div>

                  <h3 className="event-title font-display">{ev.title}</h3>

                  <div className="event-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Calendar size={13} />
                      {ev.time}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Music size={13} />
                      {ev.genre}
                    </span>
                  </div>

                  <p className="event-desc">{ev.desc}</p>
                </div>

                <button
                  type="button"
                  className="event-btn"
                  onClick={() => onOpenReserve({ occasion: `${ev.day} — ${ev.title}` })}
                >
                  <span>{t.nights.ctaEvent}</span>
                  <ArrowUpRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          <p className="eyebrow">{t.gallery.eyebrow}</p>
          <h2 className="section-title font-display">{t.gallery.title}</h2>
          <p className="section-subtitle">{t.gallery.subtitle}</p>

          <div className="gallery-grid">
            {t.gallery.items.map((item) => (
              <figure
                key={item.title}
                className={`gallery-tile ${item.span === 'wide' ? 'wide' : ''} ${
                  item.span === 'tall' ? 'tall' : ''
                }`}
                onClick={() => setLightboxItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxItem(item);
                  }
                }}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <figcaption className="gallery-overlay">
                  <span className="gallery-tag">{item.tag}</span>
                  <span className="gallery-title font-display">{item.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          <div className="vip-card">
            <div>
              <p className="eyebrow">{t.privateEvents.eyebrow}</p>
              <h2 className="section-title font-display">{t.privateEvents.title}</h2>
              <p className="section-subtitle">{t.privateEvents.desc}</p>

              <ul className="vip-perks">
                {t.privateEvents.perks.map((perk) => (
                  <li key={perk}>
                    <Check size={18} color="#f0c988" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onOpenReserve({
                    zone: 'vip',
                    guests: 8,
                    occasion: t.privateEvents.eyebrow,
                  })
                }
              >
                <span>{t.privateEvents.cta}</span>
                <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="vip-visual">
              <img
                src={IMAGES.diningTable}
                alt="MOOD VIP Lounge & Private Celebration Setup"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxItem(null)}
            aria-label="Close image preview"
          >
            <X size={22} />
          </button>

          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxItem.src} alt={lightboxItem.title} />
            <div className="lightbox-caption">
              <span className="font-display" style={{ fontSize: '1.5rem' }}>
                {lightboxItem.title}
              </span>
              <span style={{ color: '#f0c988', fontSize: '0.85rem' }}>
                {lightboxItem.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
