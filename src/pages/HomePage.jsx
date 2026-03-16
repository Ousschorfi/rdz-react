import { translations } from '../data/data';
import './HomePage.css';

function HomePage({ setPage, lang }) {
  const t = translations[lang].home;

  return (
    <>
      <div className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              <em>{t.heroTitle1}</em><br />
              {t.heroTitle2}<br />
              {t.heroTitle3}
            </h1>
            <p>{t.heroSub}</p>
            <button className="btn-primary" onClick={() => setPage('products')}>
              {t.heroBtn}
            </button>
          </div>
          <div className="hero-cans">
            <img className="can1" src="images/hero_can_1.webp" alt="RDZ Aerosol Can"
              onError={e => { e.target.style.display = 'none'; }} />
            <img className="can2" src="images/hero_can_2.webp" alt="RDZ Aerosol Can"
              onError={e => { e.target.style.display = 'none'; }} />
          </div>
        </div>
      </div>

      <div className="why-section">
        <div className="why-inner">
          <span className="section-label">{t.whyLabel}</span>
          <h2 className="section-title">{t.whyTitle}</h2>
          <div className="why-grid">
            {t.cards.map(card => (
              <div key={card.title} className="why-card">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <p className="why-cta">
            {t.whyCta}{' '}
            <strong
              style={{ cursor: 'pointer', color: 'var(--red)' }}
              onClick={() => setPage('contact')}
            >
              {t.whyCtaLink}
            </strong>
          </p>
        </div>
      </div>

      <div className="products-strip">
        <h4>{t.productsStrip}</h4>
        <div className="products-row">
          {['01', '02', '03', '04', '05'].map(n => (
            <img
              key={n}
              src={`images/products/${n}.webp`}
              alt={`Product ${n}`}
              onClick={() => setPage('products')}
              onError={e => { e.target.style.display = 'none'; }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default HomePage;