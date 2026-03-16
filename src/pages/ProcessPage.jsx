import { translations, PROCESS_STEPS } from '../data/data';
import './ProcessPage.css';

function ProcessPage({ setPage, lang }) {
  const t = translations[lang].process;
  const steps = PROCESS_STEPS[lang];

  return (
    <>
      <div className="inner-hero">
        <img src="images/process_banner.webp" alt="Process" onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      <div className="process-section">
        <span className="section-label">{t.label}</span>
        <h2 className="section-title">{t.title}</h2>
        <p className="process-intro">{t.intro}</p>

        <div className="timeline">
          {steps.map((step, i) => (
            <div key={i} className={`tl-item ${step.side}`}>
              <div className="tl-content">
                <img src={step.img} alt={step.title} loading="lazy"
                  onError={e => { e.target.style.display = 'none'; }} />
                <h2>{step.title}</h2>
                <p>{step.desc}</p>
              </div>
              <div className="tl-dot" />
            </div>
          ))}
        </div>

        <div className="process-footer">
          <p>{t.footerText}</p>
          <button className="btn-primary" onClick={() => setPage('products')}>{t.footerBtn}</button>
        </div>
      </div>
    </>
  );
}

export default ProcessPage;