import React, { useEffect, useState } from 'react';
import { X, MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { VENUE } from '../data/content';

const TIME_SLOTS = [
  '17:30',
  '18:30',
  '19:30',
  '20:30',
  '21:30',
  '22:30',
  '23:30',
];

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function ReservationDrawer({ isOpen, onClose, t, lang, preset }) {
  const [zone, setZone] = useState('skyline');
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState('20:30');
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfirmed(false);
      if (preset?.zone) setZone(preset.zone);
      if (preset?.guests) setGuests(preset.guests);
      if (preset?.occasion) setOccasion(preset.occasion);
    }
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedZoneObj =
    t.modal.zones.find((z) => z.id === zone) || t.modal.zones[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const buildWhatsAppUrl = () => {
    const msg =
      lang === 'ar'
        ? [
            'مرحباً فريق MOOD Rooftop Lounge،',
            'أود تأكيد حجز طاولة بالتفاصيل التالية:',
            `• الاسم: ${name || 'ضيف'}`,
            `• الرقم: ${phone || '-'}`,
            `• التاريخ: ${date}`,
            `• الوقت: ${time}`,
            `• عدد الأشخاص: ${guests}`,
            `• المنطقة المفضلة: ${selectedZoneObj.label}`,
            occasion ? `• ملاحظة / مناسبة: ${occasion}` : null,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello MOOD Rooftop Lounge team,',
            'I would like to confirm a table reservation:',
            `• Name: ${name || 'Guest'}`,
            `• Phone: ${phone || '-'}`,
            `• Date: ${date}`,
            `• Arrival Time: ${time}`,
            `• Party Size: ${guests} Guests`,
            `• Preferred Zone: ${selectedZoneObj.label}`,
            occasion ? `• Occasion / Note: ${occasion}` : null,
          ]
            .filter(Boolean)
            .join('\n');

    return `https://wa.me/${VENUE.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-drawer-title"
      onClick={onClose}
    >
      <div className="modal-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>
              {t.modal.eyebrow}
            </p>
            <h2
              id="reserve-drawer-title"
              className="font-display"
              style={{ fontSize: '2.1rem', lineHeight: 1.1 }}
            >
              {confirmed ? t.modal.confirmedTitle : t.modal.title}
            </h2>
          </div>

          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close booking drawer"
          >
            <X size={20} />
          </button>
        </div>

        {!confirmed ? (
          <form onSubmit={handleSubmit}>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--ivory-muted)',
                marginBottom: 22,
              }}
            >
              {t.modal.subtitle}
            </p>

            <div className="form-group">
              <span className="form-label">{t.modal.zoneLabel}</span>
              <div className="zone-grid">
                {t.modal.zones.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className={`zone-option ${zone === z.id ? 'active' : ''}`}
                    onClick={() => setZone(z.id)}
                  >
                    <div className="zone-option-title">{z.label}</div>
                    <div className="zone-option-note">{z.note}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row-2 form-group">
              <div>
                <label className="form-label" htmlFor="res-date">
                  {t.modal.dateLabel}
                </label>
                <input
                  id="res-date"
                  type="date"
                  className="form-input"
                  value={date}
                  min={getTodayIso()}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label" htmlFor="res-time">
                  {t.modal.timeLabel}
                </label>
                <select
                  id="res-time"
                  className="form-input"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} style={{ background: '#0d120f' }}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <span className="form-label">{t.modal.guestsLabel}</span>
              <div className="guest-stepper">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                >
                  −
                </button>
                <span style={{ fontWeight: 600 }}>
                  {guests} {t.modal.guestUnit}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setGuests((g) => Math.min(24, g + 1))}
                  aria-label="Increase guests"
                >
                  +
                </button>
              </div>
            </div>

            <div className="form-row-2 form-group">
              <div>
                <label className="form-label" htmlFor="res-name">
                  {t.modal.nameLabel}
                </label>
                <input
                  id="res-name"
                  type="text"
                  className="form-input"
                  placeholder={t.modal.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label" htmlFor="res-phone">
                  {t.modal.phoneLabel}
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  className="form-input"
                  placeholder={t.modal.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="res-occasion">
                {t.modal.occasionLabel}
              </label>
              <input
                id="res-occasion"
                type="text"
                className="form-input"
                placeholder={t.modal.occasionPlaceholder}
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 8 }}
            >
              <Sparkles size={16} />
              <span>{t.modal.submitBtn}</span>
            </button>
          </form>
        ) : (
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(91, 214, 138, 0.14)',
                border: '1px solid rgba(91, 214, 138, 0.35)',
                color: '#7ef0a6',
                fontSize: '0.8rem',
                fontWeight: 600,
                marginBottom: 14,
              }}
            >
              <CheckCircle2 size={15} />
              <span>{t.modal.confirmedBadge}</span>
            </div>

            <p style={{ color: 'var(--ivory-muted)', fontSize: '0.94rem', marginBottom: 18 }}>
              {t.modal.confirmedDesc}
            </p>

            <div className="pass-card">
              <div className="pass-row">
                <span style={{ color: 'var(--ivory-dim)' }}>{t.modal.nameLabel}</span>
                <strong>{name}</strong>
              </div>
              <div className="pass-row">
                <span style={{ color: 'var(--ivory-dim)' }}>{t.modal.summaryZone}</span>
                <strong style={{ color: 'var(--gold-light)' }}>
                  {selectedZoneObj.label}
                </strong>
              </div>
              <div className="pass-row">
                <span style={{ color: 'var(--ivory-dim)' }}>{t.modal.summaryDate}</span>
                <strong>
                  {date} · {time}
                </strong>
              </div>
              <div className="pass-row">
                <span style={{ color: 'var(--ivory-dim)' }}>{t.modal.summaryGuests}</span>
                <strong>
                  {guests} {t.modal.guestUnit}
                </strong>
              </div>
              {occasion && (
                <div className="pass-row">
                  <span style={{ color: 'var(--ivory-dim)' }}>{t.modal.occasionLabel}</span>
                  <strong>{occasion}</strong>
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gap: 12, marginTop: 22 }}>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <MessageCircle size={18} />
                <span>{t.modal.sendWhatsapp}</span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: '100%' }}
                onClick={() => setConfirmed(false)}
              >
                {t.modal.editBooking}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
