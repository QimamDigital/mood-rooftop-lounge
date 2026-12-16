import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/content';

export default function GalleryCarousel({ t, lang, onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const items = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [filter, lang]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.carousel-card');
    if (!card) return;
    const step = card.offsetWidth + 24;
    const rawOffset = Math.abs(el.scrollLeft);
    const idx = Math.round(rawOffset / step);
    setActiveIndex(Math.min(Math.max(idx, 0), items.length - 1));
  };

  const scrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.carousel-card');
    const step = (card ? card.offsetWidth : 340) + 24;
    const sign = lang === 'ar' ? -direction : direction;
    el.scrollBy({ left: sign * step, behavior: 'smooth' });
  };

  const scrollToIndex = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.carousel-card');
    const step = (card ? card.offsetWidth : 340) + 24;
    const sign = lang === 'ar' ? -1 : 1;
    el.scrollTo({ left: sign * index * step, behavior: 'smooth' });
  };

  const pad = (n) => String(n).padStart(2, '0');
  const progressPct = items.length > 1 ? ((activeIndex + 1) / items.length) * 100 : 100;

  return (
    <section className="section section-border" id="menu">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>{t.gallery.title}</h2>
            <p className="section-sub">{t.gallery.subtitle}</p>
          </div>

          <div className="carousel-controls-top">
            <span className="carousel-counter" dir="ltr">
              <strong>{pad(activeIndex + 1)}</strong> / {pad(items.length)}
            </span>
            <div className="carousel-arrows">
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => scrollByCards(-1)}
                aria-label="Previous slides"
              >
                {lang === 'ar' ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
              </button>
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => scrollByCards(1)}
                aria-label="Next slides"
              >
                {lang === 'ar' ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Menu Categories">
          {t.gallery.filters.map((f) => {
            const count =
              f.id === 'all'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="carousel-shell">
          <div
            ref={trackRef}
            className="carousel-track"
            onScroll={handleScroll}
            tabIndex={0}
            aria-label="Kitchen and Bar Carousel"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') scrollByCards(lang === 'ar' ? -1 : 1);
              if (e.key === 'ArrowLeft') scrollByCards(lang === 'ar' ? 1 : -1);
            }}
          >
            {items.map((item, idx) => {
              const copy = item[lang];
              return (
                <article
                  key={item.id}
                  className="carousel-card"
                  onClick={() =>
                    onOpenLightbox(
                      items.map((x) => ({
                        src: x.src,
                        title: x[lang].title,
                        desc: x[lang].desc,
                      })),
                      idx
                    )
                  }
                >
                  <div className="gallery-media">
                    <img src={item.src} alt={copy.title} loading="lazy" />
                  </div>
                  <div className="gallery-meta">
                    <h3 className="gallery-title">{copy.title}</h3>
                    <span className="gallery-cat">{copy.cat}</span>
                  </div>
                  <p className="gallery-desc">{copy.desc}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="carousel-footer">
          <div className="carousel-progress-track">
            <div
              className="carousel-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="carousel-dots" aria-label="Slide indicators">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
