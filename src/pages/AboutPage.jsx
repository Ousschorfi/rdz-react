import { useState } from 'react';
import { translations, FAQ_DATA, MISSIONS } from '../data/data';
import './AboutPage.css';

const TEAM = [
  { name: 'Idir Mustapha', role: { en: 'Head of Quality Control', fr: 'Responsable Contrôle Qualité', ar: 'رئيس التحكم في الجودة' } },
  { name: 'Amri Ali', role: { en: 'Head of Production', fr: 'Responsable Production', ar: 'رئيس الإنتاج' } },
  { name: 'Slimanou Karim', role: { en: 'Administrative & Financial Director', fr: 'Directeur Administratif et Financier', ar: 'المدير الإداري والمالي' } },
  { name: 'Refas Saïd', role: { en: 'Head of Supply', fr: 'Responsable Approvisionnement', ar: 'رئيس التوريد' } },
  { name: 'Harat Safia', role: { en: 'Secretary', fr: 'Secrétaire', ar: 'سكرتير' } },
  { name: 'Belkadi Mohamed', role: { en: 'HRM', fr: 'Ressources Humaines', ar: 'إدارة الموارد البشرية' } },
  { name: 'Henni Mahrez', role: { en: 'Head of Graphic Design & Development', fr: 'Responsable Design & Développement', ar: 'رئيس التصميم والتطوير' } },
  { name: 'Boualem Thameur', role: { en: 'Head of Maintenance', fr: 'Responsable Maintenance', ar: 'رئيس الصيانة' } },
  { name: 'Benaziz Redouane', role: { en: 'Team Leader', fr: "Chef d'équipe", ar: 'قائد الفريق' } },
  { name: 'Sekkal Mahieddine', role: { en: 'Team Leader', fr: "Chef d'équipe", ar: 'قائد الفريق' } },
  { name: 'Nedjari Mohamed Amine', role: { en: 'Team Leader', fr: "Chef d'équipe", ar: 'قائد الفريق' } },
  { name: 'Barket Mounir', role: { en: 'Team Leader', fr: "Chef d'équipe", ar: 'قائد الفريق' } },
];

function AboutPage({ setPage, lang }) {
  const [openMission, setOpenMission] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const t = translations[lang].about;
  const missions = MISSIONS[lang];
  const faqs = FAQ_DATA[lang];

return (
    <>
      <div className="inner-hero">
        <img src="images/about_banner.webp" alt="About banner"
          onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      {/* STORY SECTION */}
      <div className="about-intro">
        {/* Decorations */}
        <div className="about-deco-quote">"</div>
        <div className="about-deco-dots" />
        <div className="about-deco-line" />

        <div className="about-text">
          <span className="section-label">{t.storyLabel}</span>
          <h2 className="section-title">{t.storyTitle}</h2>
          <p>{t.storyP1}</p>
          <p>{t.storyP2}</p>
          <button className="btn-primary" onClick={() => setPage('contact')}>{t.storyBtn}</button>
        </div>
        <div className="about-img-wrap">
          <img src="images/logo.png" alt="RDZ Can"
            onError={e => { e.target.style.display = 'none'; }} />
          <div className="about-img-frame" />
          <div className="about-img-badge">
            <span className="about-badge-year">2021</span>
            <span className="about-badge-label">{lang === 'fr' ? 'Fondée' : lang === 'ar' ? 'تأسست' : 'Founded'}</span>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="about-stats-bar">
        {[
          { value: '45+', label: lang === 'fr' ? 'Produits' : lang === 'ar' ? 'منتج' : 'Products' },
          { value: '9', label: lang === 'fr' ? 'Couleurs Pantone' : lang === 'ar' ? 'ألوان بانتون' : 'Pantone Colors' },
          { value: '20K+', label: lang === 'fr' ? 'MOQ par produit' : lang === 'ar' ? 'الحد الأدنى للطلب' : 'MOQ per product' },
          { value: '100%', label: lang === 'fr' ? 'Aluminium' : lang === 'ar' ? 'ألومنيوم' : 'Aluminum' },
        ].map((s, i) => (
          <div key={i} className="about-stat">
            <div className="about-stat-value">{s.value}</div>
            <div className="about-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* MISSIONS */}
      <div className="missions-section">
        <div className="missions-deco-dots" />
        <div className="missions-header">
          <span className="section-label">{t.missionsLabel}</span>
          <h2 className="section-title">{t.missionsTitle}</h2>
        </div>
        <div className="missions-grid">
          {missions.map((m, i) => (
            <div key={i}
              className={`mission-item ${openMission === i ? 'open' : ''}`}
              onClick={() => setOpenMission(openMission === i ? null : i)}>
              <h4>
                <span className="mission-num">0{i + 1}</span>
                <span className="arrow-icon">{openMission === i ? '▼' : '▶'}</span>
                {m.title}
              </h4>
              {openMission === i && <p>{m.desc}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="faq-section">
        <div className="faq-deco-lines" />
        <div className="faq-inner">
          <div className="faq-header">
            <h5>{t.faqLabel}</h5>
            <h2>{t.faqTitle}</h2>
            <p>{t.faqSub}</p>
          </div>
          {faqs.map((f, i) => (
            <div key={i}
              className={`faq-item ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div className="faq-q">
                <span className="faq-num">0{i + 1}</span>
                <span>{f.q}</span>
                <i className={`bi ${openFaq === i ? 'bi-dash-circle' : 'bi-plus-circle'}`} />
              </div>
              <div className="faq-a"><p>{f.a}</p></div>
            </div>
          ))}
          <div className="faq-cta">
            <button className="btn-primary" onClick={() => setPage('contact')}>{t.faqBtn}</button>
          </div>
        </div>
      </div>

      {/* TEAM */}
      <div className="team-section">
        <div className="team-deco-dots" />
        <span className="section-label">{t.teamLabel}</span>
        <h2 className="section-title">{t.teamTitle}</h2>
        <div className="team-grid">
          <div className="team-card manager-card">
            <div className="manager-icon">
              <i className="bi bi-person-badge" />
            </div>
            <h4>Djebbar Mohamed</h4>
            <p>{t.managerTitle}</p>
          </div>
          {TEAM.map((member, i) => (
            <div key={i} className="team-card">
              <div className="team-card-icon">
                <i className="bi bi-person" />
              </div>
              <h4>{member.name}</h4>
              <p>{member.role[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AboutPage;