import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function MenuSection({ t, onOpenReserve }) {
  const [activeId, setActiveId] = useState('cocktails');
  const activeCategory =
    t.menu.categories.find((c) => c.id === activeId) || t.menu.categories[0];

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <p className="eyebrow">{t.menu.eyebrow}</p>
        <h2 className="section-title font-display">{t.menu.title}</h2>
        <p className="section-subtitle">{t.menu.subtitle}</p>

        <div className="menu-tabs" role="tablist" aria-label="Menu Categories">
          {t.menu.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={cat.id === activeCategory.id}
              className={`menu-tab ${cat.id === activeCategory.id ? 'active' : ''}`}
              onClick={() => setActiveId(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-layout">
          <div>
            <div className="menu-list">
              {activeCategory.items.map((item) => (
                <article key={item.name} className="menu-item">
                  <div className="menu-item-top">
                    <div className="menu-item-title-wrap">
                      <h3 className="menu-item-name font-display">{item.name}</h3>
                      {item.badge && <span className="menu-badge">{item.badge}</span>}
                    </div>
                    <span className="menu-price">
                      {item.price} {t.menu.currency}
                    </span>
                  </div>
                  <p className="menu-desc">{item.desc}</p>
                </article>
              ))}
            </div>
            <p className="menu-footnote">{t.menu.note}</p>
          </div>

          <aside className="menu-spotlight">
            <div className="menu-spotlight-img">
              <img
                src={activeCategory.image}
                alt={activeCategory.label}
                loading="lazy"
              />
            </div>
            <div className="menu-spotlight-body">
              <p className="menu-spotlight-caption">{activeCategory.caption}</p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => onOpenReserve({ occasion: activeCategory.label })}
              >
                <span>{t.nav.reserve}</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
