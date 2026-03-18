import { useEffect, useRef } from 'react';
import { translations } from '../data/data';
import './HomePage.css';

function HomePage({ setPage, lang }) {
  const t = translations[lang].home;
  const canRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!canRef.current || !heroRef.current) return;
      const heroHeight = heroRef.current.offsetHeight;
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / heroHeight, 1);
      const rotation = progress * 360;
      const scale = 1 + progress * 0.08;
      const translateY = progress * -30;
      canRef.current.style.transform =
        `rotate(${rotation}deg) scale(${scale}) translateY(${translateY}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
              {/* HERO */}
            <div className="hero" ref={heroRef}>

              {/* Dot grid top-left */}
              <div className="deco deco-dots-tl" />

              {/* Dot grid bottom-center */}
              <div className="deco deco-dots-bc" />

              {/* Vertical accent lines right */}
              <div className="deco deco-line-r1" />
              <div className="deco deco-line-r2" />

              {/* Corner bracket top-left */}
              <div className="deco deco-corner-tl" />

              {/* Corner bracket bottom-right */}
        <div className="deco deco-corner-br" />
          <div dir='ltr' className="hero-inner">
            <div dir='ltr' className="hero-text">

              <div className="hero-badge">
                <span></span>
                {lang === 'fr' ? 'Fabricant leader' : lang === 'ar' ? 'المصنِع الرئيسي' : 'Leading Manufacturer'}
              </div>

              <h1>
                <em>{t.heroTitle1}</em>
                {t.heroTitle2}<br />
                {t.heroTitle3}
              </h1>

              <p>{t.heroSub}</p>

              <div className="hero-actions">
                <button className="btn-primary" onClick={() => setPage('products')}>
                  {t.heroBtn}
                </button>
                <button className="hero-link" onClick={() => setPage('about')}>
                  <i className="bi bi-play-circle" />
                  {lang === 'fr' ? 'À propos de nous': lang === 'ar' ? 'معلومات عنا' : 'About us'}
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <div className="hero-stat-value">45+</div>
                  <div className="hero-stat-label">{lang === 'fr' ? 'Produits' : 'Products'}</div>
                </div>
                <div>
                  <div className="hero-stat-value">2021</div>
                  <div className="hero-stat-label">{lang === 'fr' ? 'Fondée' : 'Founded'}</div>
                </div>
                <div>
                  <div className="hero-stat-value">9</div>
                  <div className="hero-stat-label">{lang === 'fr' ? 'Couleurs Pantone' : 'Pantone Colors'}</div>
                </div>
              </div>

            </div>
            <div dir='ltr' className="hero-cans">
              <img className="can1" src="images/hero_can_1.webp" alt="RDZ Aerosol Can"
                onError={e => { e.target.style.display = 'none'; }} />
              <img className="can2" src="images/hero_can_2.webp" alt="RDZ Aerosol Can"
                onError={e => { e.target.style.display = 'none'; }} />
            </div>
          </div>
        </div>

      <div className="why-section">
                {/* Dot grid decoration */}
        <div className="why-deco-dots" />

        <div className="why-inner">
          <span className="section-label">{t.whyLabel}</span>
          <h2 className="section-title">{t.whyTitle}</h2>
          <div className="why-grid">
            {t.cards.map((card, i) => (
              <div key={card.title} className="why-card">
                <div className="why-card-number">0{i + 1}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <p className="why-cta">
            {t.whyCta}{' '}
            <strong style={{ cursor: 'pointer', color: 'var(--red)' }} onClick={() => setPage('contact')}>
              {t.whyCtaLink}
            </strong>
          </p>
        </div>
      </div>

      <div className="products-strip">
        <h4>{t.productsStrip}</h4>
        <div dir='ltr' className="products-row">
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