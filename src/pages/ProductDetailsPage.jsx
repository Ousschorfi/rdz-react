import { useState } from 'react';
import { PRODUCT_DETAILS_CONTENT } from '../data/data';
import './ProductDetailsPage.css';

const DIAM_45 = [
  { img: 'img/Round 45x190.webp', label: 'Round' },
  { img: 'img/Round shape A 45x190.webp', label: 'Round Shape A' },
  { img: 'img/Round shape B 45x150.webp', label: 'Round Shape B' },
  { img: 'img/Gorge 45x190.webp', label: 'Gorge' },
  { img: 'img/Gorge shape A 45x190.webp', label: 'Gorge Shape A' },
  { img: 'img/Gorge shape B 45x190.webp', label: 'Gorge Shape B' },
  { img: 'img/Gorge shape C 45x190.webp', label: 'Gorge Shape C' },
  { img: 'img/Gorge shape D 45x190.webp', label: 'Gorge Shape D' },
  { img: 'img/Flat 45x190.webp', label: 'Flat' },
  { img: 'img/Flat shape A 45x190.webp', label: 'Flat Shape A' },
  { img: 'img/Oval 45x150.webp', label: 'Oval' },
];

const DIAM_53 = [
  { img: 'img/Round 173.webp', label: 'Round' },
  { img: 'img/Gorge 173.webp', label: 'Gorge' },
  { img: 'img/Gorge shape A 150.webp', label: 'Gorge Shape A' },
  { img: 'img/Flat 150.webp', label: 'Flat' },
  { img: 'img/Flat shape A1 150.webp', label: 'Flat Shape A-1' },
  { img: 'img/Flat shape A2 150.webp', label: 'Flat Shape A-2' },
  { img: 'img/Flat shape A3 150.webp', label: 'Flat Shape A-3' },
  { img: 'img/Flat shape A4 140.webp', label: 'Flat Shape A-4' },
  { img: 'img/Flat shape B1 140.webp', label: 'Flat Shape B-1' },
];

function Carousel({ items }) {
  const [index, setIndex] = useState(0);
  const visible = 4;
  const max = Math.max(0, items.length - visible);

  return (
    <div className="pd-carousel-wrap">
      <button className="pd-arrow left" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>‹</button>
      <div className="pd-carousel">
        <div className="pd-carousel-track" style={{ transform: `translateX(-${index * (100 / visible)}%)` }}>
          {items.map((p, i) => (
            <div key={i} className="pd-product">
              <img src={p.img} alt={p.label} loading="lazy" onError={e => { e.target.style.display = 'none'; }} />
              <p>{p.label}</p>
            </div>
          ))}
        </div>
      </div>
      <button className="pd-arrow right" onClick={() => setIndex(i => Math.min(max, i + 1))} disabled={index >= max}>›</button>
    </div>
  );
}

function ProductDetailsPage({ lang }) {
  const t = PRODUCT_DETAILS_CONTENT[lang];
  const [activeTooltip, setActiveTooltip] = useState(null);

  const leftTooltips = [t.tooltips.metalSoft, t.tooltips.metalSemi, t.tooltips.metalGlossy];
  const rightTooltips = [t.tooltips.whiteSoft, t.tooltips.whiteSemi, t.tooltips.whiteGlossy];

  return (
    <>
      <div className="inner-hero">
        <img src="images/rd_banner.webp" alt="Products Details"
          onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      <div className="pd-section">
        <h2 className="pd-section-title">{t.shapesTitle}</h2>

        <h3 className="pd-diam-title">{t.diam45}</h3>
        <Carousel items={DIAM_45} />

        <h3 className="pd-diam-title">{t.diam53}</h3>
        <Carousel items={DIAM_53} />

        <h2 className="pd-section-title" style={{ marginTop: 60 }}>{t.heightTitle}</h2>
        <div className="pd-graph">
          <img src="images/GRAPHE-600x338.webp" alt={t.heightTitle}
            onError={e => { e.target.style.display = 'none'; }} />
        </div>
      </div>

            <section className="pd-printing">
        <div className="pd-printing-inner">
          <h2>{t.printTitle}</h2>
          <p>{t.printDesc}</p>

          <div className="pd-printing-layout">
            <ol className="pd-features">
              {t.features.map((f, i) => <li key={i}>{f}</li>)}
            </ol>

            <div className="pd-can-wrap" onClick={() => setActiveTooltip(null)}>
              <img src="images/vernis.webp" alt="Can finishing"
                onError={e => { e.target.style.display = 'none'; }} />

              {leftTooltips.map((tip, i) => (
                <div key={i} className={`pd-indicator left ${activeTooltip === `l${i}` ? 'active' : ''}`}
                  style={{ top: `${15 + i * 30}%` }}
                  onClick={e => { e.stopPropagation(); setActiveTooltip(activeTooltip === `l${i}` ? null : `l${i}`); }}>
                  {activeTooltip === `l${i}` && <div className="pd-tooltip">{tip}</div>}
                </div>
              ))}

              {rightTooltips.map((tip, i) => (
                <div key={i} className={`pd-indicator right ${activeTooltip === `r${i}` ? 'active' : ''}`}
                  style={{ top: `${15 + i * 30}%` }}
                  onClick={e => { e.stopPropagation(); setActiveTooltip(activeTooltip === `r${i}` ? null : `r${i}`); }}>
                  {activeTooltip === `r${i}` && <div className="pd-tooltip">{tip}</div>}
                </div>
              ))}
            </div>

            <div className="pd-right-features">
              <p className="pd-right-label">{t.tooltips.whiteSoft.split('+')[0]}</p>
              <ul>
                <li>{t.tooltips.whiteSoft}</li>
                <li>{t.tooltips.whiteSemi}</li>
                <li>{t.tooltips.whiteGlossy}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetailsPage;