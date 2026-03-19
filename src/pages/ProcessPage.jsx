import { useState, useEffect, useRef } from 'react';
import { translations, PROCESS_STEPS } from '../data/data';
import './ProcessPage.css';

function StepCard({ step, index, lang }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`step-card ${visible ? 'visible' : ''} ${index % 2 === 0 ? 'step-left' : 'step-right'}`}
    >
      <div className="step-number">0{index + 1}</div>
      <div className="step-img-wrap">
        <img src={step.img} alt={step.title} loading="lazy"
          onError={e => { e.target.style.display = 'none'; }} />
        <div className="step-img-overlay" />
      </div>
      <div className="step-body">
        <div className="step-tag">{lang === 'fr' ? 'Étape' : 'Step'} 0{index + 1}</div>
        <h2>{step.title}</h2>
        <p>{step.desc}</p>
      </div>
    </div>
  );
}

function ProcessPage({ setPage, lang }) {
  const t = translations[lang].process;
  const steps = PROCESS_STEPS[lang];

  return (
    <>
      <div className="inner-hero">
        <img src="images/process_banner.webp" alt="Process"
          onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      <div className="process-intro-section">
        <div className="process-intro-inner">
          <span className="section-label">{t.label}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="process-intro">{t.intro}</p>
          <div className="process-stats">
            <div className="process-stat">
              <span className="process-stat-value">5</span>
              <span className="process-stat-label">{lang === 'fr' ? 'Étapes' : lang === 'ar' ? 'خطوات' : 'Steps'}</span>
            </div>
            <div className="process-stat">
              <span className="process-stat-value">400T</span>
              <span className="process-stat-label">{lang === 'fr' ? 'Force de presse' : lang === 'ar' ? 'قوة الضغط' : 'Press Force'}</span>
            </div>
            <div className="process-stat">
              <span className="process-stat-value">80°C</span>
              <span className="process-stat-label">{lang === 'fr' ? 'Lavage' : lang === 'ar' ? 'درجة الغسيل' : 'Wash Temp'}</span>
            </div>
            <div className="process-stat">
              <span className="process-stat-value">9</span>
              <span className="process-stat-label">{lang === 'fr' ? 'Couleurs' : lang === 'ar' ? 'الألوان' : 'Colors'}</span>
            </div>
          </div>
        </div>
      </div>

      <div dir='ltr' className="steps-section">
        {steps.map((step, i) => (
          <StepCard key={i} step={step} index={i} lang={lang} />
        ))}
      </div>

      <div className="process-cta">
        <div className="process-cta-inner">
          <h2>{lang === 'fr' ? 'Prêt à commencer ?' : lang === 'ar' ? 'جاهز للبدء؟' : 'Ready to get started?'}</h2>
          <p>{t.footerText}</p>
          <div className="process-cta-btns">
            <button className="btn-primary" onClick={() => setPage('products')}>{t.footerBtn}</button>
            <button className="btn-outline" onClick={() => setPage('contact')}>
              {lang === 'fr' ? 'Nous contacter' : lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProcessPage;