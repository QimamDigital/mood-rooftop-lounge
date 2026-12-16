import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTENT, VENUE } from './data/content';
import { SiteFooter, SiteHeader, usePersistedLang } from './components/Layout';

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function ContactPage() {
  const [lang, toggleLang] = usePersistedLang();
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
        ? 'الحجوزات والتواصل — THE MOOD | عمّان'
        : 'Contact & Reservations — THE MOOD | Amman';
    setGuestCount(CONTENT[lang].contact.guestOptions[1]);
  }, [lang]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines =
      lang === 'ar'
        ? [
            'مرحباً فريق The Mood، أود حجز طاولة:',
            `الاسم: ${guestName}`,
            `الهاتف: ${guestPhone}`,
            `التاريخ: ${guestDate} — ${guestTime}`,
            `عدد الأشخاص: ${guestCount}`,
            guestNotes ? `ملاحظات: ${guestNotes}` : null,
          ]
        : [
            'Hello The Mood team, I would like to book a table:',
            `Name: ${guestName}`,
            `Phone: ${guestPhone}`,
            `Date: ${guestDate} at ${guestTime}`,
            `Guests: ${guestCount}`,
            guestNotes ? `Notes: ${guestNotes}` : null,
          ];

    setWaLink(
      `https://wa.me/${VENUE.phoneRaw}?text=${encodeURIComponent(
        lines.filter(Boolean).join('\n')
      )}`
    );
  };

  return (
    <>
      <SiteHeader t={t} lang={lang} onToggleLang={toggleLang} activePage="contact" />

      <main className="contact-page-main">
        <section className="section">
          <div className="container contact-grid">
            <div>
              <h1 className="contact-heading">{t.contact.title}</h1>
              <p className="section-sub">{t.contact.subtitle}</p>

              <div className="contact-spec-list">
                {t.contact.rows.map((row) => (
                  <div key={row.label} className="contact-spec-item">
                    <span className="contact-row-label">{row.label}</span>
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
                    {row.hasMap && (
                      <a
                        href={VENUE.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-map-link"
                      >
                        <span>{t.contact.mapLink}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-form-panel">
              <h2>{t.contact.formTitle}</h2>

              <form onSubmit={handleSubmit}>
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
                  style={{ width: '100%', marginTop: 22 }}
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
                      style={{ minHeight: 42, padding: '9px 20px' }}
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

      <SiteFooter t={t} activePage="contact" showPhone={false} />
    </>
  );
}
