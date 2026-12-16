import React from 'react';
import { Sun, Moon, ArrowUpRight, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/content';

export default function Hero({ t, vibe, onVibeChange, onOpenReserve }) {
  const currentVibe = t.hero.vibes[vibe];

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <img
          src={vibe === 'sunset' ? IMAGES.heroSunset : IMAGES.heroMidnight}
          alt="MOOD Rooftop Lounge overlooking Amman skyline"
        />
        <div className={`hero-scrim ${vibe}`} />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="pulse-dot" />
            <span>{t.hero.statusPill}</span>
          </div>

          <p className="eyebrow">{t.hero.eyebrow}</p>

          <h1 className="hero-title font-display">
            <span>{t.hero.titleLine1}</span>
            <br />
            <span className="accent">{t.hero.titleLine2}</span>
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenReserve()}
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowUpRight size={17} />
            </button>

            <a href="#menu" className="btn btn-ghost">
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>

          <div className="hero-metrics">
            {t.hero.metrics.map((item) => (
              <div key={item.label}>
                <div className="metric-val font-display">{item.value}</div>
                <div className="metric-lbl">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="vibe-card" aria-label={t.hero.vibeLabel}>
          <div className="vibe-header">
            <span>{t.hero.vibeLabel}</span>
            <Sparkles size={15} />
          </div>

          <div className="vibe-toggle" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={vibe === 'sunset'}
              className={`vibe-btn ${vibe === 'sunset' ? 'active' : ''}`}
              onClick={() => onVibeChange('sunset')}
            >
              <Sun size={15} />
              <span>{t.hero.vibes.sunset.label}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vibe === 'midnight'}
              className={`vibe-btn ${vibe === 'midnight' ? 'active' : ''}`}
              onClick={() => onVibeChange('midnight')}
            >
              <Moon size={15} />
              <span>{t.hero.vibes.midnight.label}</span>
            </button>
          </div>

          <div className="vibe-time font-display">{currentVibe.time}</div>
          <p className="vibe-note">{currentVibe.note}</p>

          <div className="vibe-track">
            <span className="eq-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{currentVibe.track}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
