import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Sparkles,
  Instagram,
  MessageCircle,
  ExternalLink,
  CalendarCheck,
} from 'lucide-react';
import { CONTENT, VENUE } from './data/content';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import NightsAndGallery from './components/NightsAndGallery';
import ReservationDrawer from './components/ReservationDrawer';

export default function App() {
  const [lang, setLang] = useState('en');
  const [vibe, setVibe] = useState('sunset');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reservePreset, setReservePreset] = useState(null);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'MOOD روفتوب لاونج — أم أذينة، عمّان'
        : 'MOOD Rooftop Lounge — Um Uthaina, Amman';
  }, [lang]);

  const handleOpenReserve = (preset = null) => {
    setReservePreset(preset);
    setReserveOpen(true);
  };

  return (
    <>
      <Navbar
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenReserve={handleOpenReserve}
      />

      <main>
        <Hero
          t={t}
          vibe={vibe}
          onVibeChange={setVibe}
          onOpenReserve={handleOpenReserve}
        />

        <section id="experience" className="section">
          <div className="container">
            <p className="eyebrow">{t.story.eyebrow}</p>
            <h2 className="section-title font-display">{t.story.title}</h2>
            <p className="section-subtitle">{t.story.subtitle}</p>

            <div className="pillars-grid">
              {t.story.pillars.map((pillar) => (
                <article key={pillar.num} className="pillar-card">
                  <div className="pillar-img-wrap">
                    <img src={pillar.image} alt={pillar.title} loading="lazy" />
                    <span className="pillar-num">{pillar.num}</span>
                  </div>
                  <div className="pillar-body">
                    <span className="pillar-tag">{pillar.tag}</span>
                    <h3 className="pillar-title font-display">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <MenuSection t={t} onOpenReserve={handleOpenReserve} />

        <NightsAndGallery t={t} onOpenReserve={handleOpenReserve} />

        <section id="visit" className="section" style={{ paddingTop: 24 }}>
          <div className="container">
            <p className="eyebrow">{t.visit.eyebrow}</p>
            <h2 className="section-title font-display">{t.visit.title}</h2>

            <div className="visit-grid">
              <div className="visit-card">
                <div className="visit-rows">
                  <div className="visit-row">
                    <div className="visit-icon">
                      <MapPin size={19} />
                    </div>
                    <div>
                      <div className="visit-label">{t.visit.addressLabel}</div>
                      <div className="visit-value">{t.visit.addressValue}</div>
                    </div>
                  </div>

                  <div className="visit-row">
                    <div className="visit-icon">
                      <Clock size={19} />
                    </div>
                    <div>
                      <div className="visit-label">{t.visit.hoursLabel}</div>
                      <div className="visit-value">{t.visit.hoursValue}</div>
                    </div>
                  </div>

                  <div className="visit-row">
                    <div className="visit-icon">
                      <Phone size={19} />
                    </div>
                    <div>
                      <div className="visit-label">{t.visit.phoneLabel}</div>
                      <a
                        href={`tel:+${VENUE.phoneRaw}`}
                        className="visit-value"
                        dir="ltr"
                        style={{ display: 'inline-block', color: 'var(--gold-light)' }}
                      >
                        {VENUE.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="visit-row">
                    <div className="visit-icon">
                      <Sparkles size={19} />
                    </div>
                    <div>
                      <div className="visit-label">{t.visit.dressLabel}</div>
                      <div className="visit-value">{t.visit.dressValue}</div>
                    </div>
                  </div>
                </div>

                <div className="visit-actions">
                  <a
                    href={VENUE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} />
                    <span>{t.visit.openMaps}</span>
                  </a>

                  <a
                    href={`https://wa.me/${VENUE.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <MessageCircle size={16} />
                    <span>{t.visit.whatsappDirect}</span>
                  </a>

                  <a
                    href={VENUE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                    aria-label="MOOD Rooftop Instagram"
                  >
                    <Instagram size={16} />
                    <span dir="ltr">{VENUE.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <div className="map-frame-card">
                <iframe
                  title="MOOD Rooftop Lounge Um Uthaina Amman Map"
                  src="https://www.google.com/maps?q=MOOD+Rooftop+Lounge+Um+Uthaina+Amman+Jordan&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand-mark">
              <span className="brand-word">{t.brand.name}</span>
              <span className="brand-sub">{t.brand.city}</span>
            </div>
            <p
              style={{
                color: 'var(--ivory-dim)',
                fontSize: '0.86rem',
                marginTop: 10,
                maxWidth: 380,
              }}
            >
              {t.footer.tagline}
            </p>
          </div>

          <div className="footer-meta">
            <span>{t.footer.rights}</span>
            <span className="footer-credit">{t.footer.credit}</span>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky-cta">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => handleOpenReserve()}
        >
          <CalendarCheck size={16} />
          <span>{t.nav.reserve}</span>
        </button>
        <a
          href={`https://wa.me/${VENUE.phoneRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>
      </div>

      <ReservationDrawer
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        t={t}
        lang={lang}
        preset={reservePreset}
      />
    </>
  );
}
