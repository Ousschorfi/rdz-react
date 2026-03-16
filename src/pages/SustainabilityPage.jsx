import { translations } from '../data/data';
import './SustainabilityPage.css';

function SustainabilityPage({ lang }) {
  const t = translations[lang].sustainability;

  return (
    <>
      <div className="inner-hero">
        <img src="images/sustainability_banner.webp" alt="Sustainability"
          onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      <div className="sustain-intro">
        <span className="section-label">{t.label}</span>
        <h2 className="section-title">{t.title}</h2>
        <p>{t.intro}</p>
      </div>

      <div className="sustain-cards">
        {t.cards.map((card, i) => (
          <div key={i} className="sustain-card">
            <div className="sustain-card-number">{String(i + 1).padStart(2, '0')}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="sustain-banner">
        <div className="sustain-banner-inner">
          <h2>{t.bannerTitle}</h2>
          <p>{t.bannerText}</p>
        </div>
        <img src="images/rd_banner.webp" alt="Sustainability"
          onError={e => { e.target.style.display = 'none'; }} />
      </div>
    </>
  );
}

export default SustainabilityPage;