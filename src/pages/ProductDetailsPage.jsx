import { useState, useRef, useEffect } from 'react';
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

function Lightbox({ item, items, onClose }) {
  const [current, setCurrent] = useState(items.findIndex(i => i.img === item.img));
  const imgRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrent(c => Math.min(c + 1, items.length - 1));
      if (e.key === 'ArrowLeft') setCurrent(c => Math.max(c - 1, 0));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleMouseMove = (e) => {
    if (!imgRef.current || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    imgRef.current.style.transformOrigin = `${x}% ${y}%`;
    imgRef.current.style.transform = 'scale(2)';
  };

  const handleMouseLeave = () => {
    if (!imgRef.current) return;
    imgRef.current.style.transform = 'scale(1)';
    imgRef.current.style.transformOrigin = 'center center';
  };

  const currentItem = items[current];

  return (
    <div className="lb-overlay" onClick={onClose}>
      <div className="lb-box" onClick={e => e.stopPropagation()}>
        <button className="lb-close" onClick={onClose}><i className="bi bi-x-lg" /></button>
        <div className="lb-counter">{current + 1} / {items.length}</div>
        <button className="lb-nav lb-prev" onClick={() => setCurrent(c => Math.max(c - 1, 0))} disabled={current === 0}>
          <i className="bi bi-chevron-left" />
        </button>
        <div className="lb-img-wrap" ref={wrapRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
          <img ref={imgRef} src={currentItem.img} alt={currentItem.label}
            onError={e => { e.target.style.display = 'none'; }} />
          <div className="lb-zoom-hint"><i className="bi bi-zoom-in" /></div>
        </div>
        <button className="lb-nav lb-next" onClick={() => setCurrent(c => Math.min(c + 1, items.length - 1))} disabled={current === items.length - 1}>
          <i className="bi bi-chevron-right" />
        </button>
        <div className="lb-label">{currentItem.label}</div>
        <div className="lb-thumbs">
          {items.map((item, i) => (
            <div key={i} className={`lb-thumb ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)}>
              <img src={item.img} alt={item.label} onError={e => { e.target.style.display = 'none'; }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShapesGrid({ lang }) {
  const [activeDiam, setActiveDiam] = useState(45);
  const [lightboxItem, setLightboxItem] = useState(null);
  const items = activeDiam === 45 ? DIAM_45 : DIAM_53;

  return (
    <div className="shapes-section">
      {lightboxItem && <Lightbox item={lightboxItem} items={items} onClose={() => setLightboxItem(null)} />}
      <div className="shapes-tabs">
        <button className={`shapes-tab ${activeDiam === 45 ? 'active' : ''}`} onClick={() => setActiveDiam(45)}>
          Ø 45 mm
          <span>{DIAM_45.length} {lang === 'ar' ? 'شكل' : lang === 'fr' ? 'formes' : 'shapes'}</span>
        </button>
        <button className={`shapes-tab ${activeDiam === 53 ? 'active' : ''}`} onClick={() => setActiveDiam(53)}>
          Ø 53 mm
          <span>{DIAM_53.length} {lang === 'ar' ? 'شكل' : lang === 'fr' ? 'formes' : 'shapes'}</span>
        </button>
      </div>
      <div className="shapes-grid">
        {items.map((p, i) => (
          <div key={i} className="shape-card" onClick={() => setLightboxItem(p)}>
            <div className="shape-card-img">
              <img src={p.img} alt={p.label} loading="lazy" onError={e => { e.target.style.display = 'none'; }} />
              <div className="shape-card-overlay"><i className="bi bi-arrows-fullscreen" /></div>
            </div>
            <p>{p.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CanAssembly({ lang }) {
  const [visibleParts, setVisibleParts] = useState([]);
  const sectionRef = useRef(null);

  const parts = [
    { img: 'images/valve_cap.webp', label: lang === 'ar' ? 'غطاء الصمام' : lang === 'fr' ? 'Capuchon de valve' : 'Valve Cap' },
    { img: 'images/gasket.webp', label: lang === 'ar' ? 'الحلقة المانعة للتسرب' : lang === 'fr' ? 'Joint' : 'Gasket' },
    { img: 'images/stem.webp', label: lang === 'ar' ? 'عمود الصمام' : lang === 'fr' ? 'Tige' : 'Stem' },
    { img: 'images/spring.webp', label: lang === 'ar' ? 'الزنبرك' : lang === 'fr' ? 'Ressort' : 'Spring' },
    { img: 'images/body.webp', label: lang === 'ar' ? 'جسم العلبة' : lang === 'fr' ? 'Corps' : 'Can Body' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          parts.forEach((_, i) => {
            setTimeout(() => {
              setVisibleParts(prev => [...prev, i]);
            }, i * 350);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="can-assembly-section" ref={sectionRef}>
      <div className="can-assembly-header">
        <span className="section-label">
          {lang === 'ar' ? 'تركيبة العلبة' : lang === 'fr' ? 'Anatomie de la boîte' : 'Can Anatomy'}
        </span>
        <h2>
          {lang === 'ar' ? 'مكونات علبة الأيروسول'
            : lang === 'fr' ? "Composants d'une boîte aérosol"
            : 'Inside the Aerosol Can'}
        </h2>
        <p>
          {lang === 'ar' ? 'كل علبة أيروسول تتكون من مكونات دقيقة مصممة للعمل معاً بشكل مثالي.'
            : lang === 'fr' ? 'Chaque boîte aérosol est composée de pièces de précision.'
            : 'Every aerosol can is built from precision components engineered to work together.'}
        </p>
      </div>

      <div className="can-assembly-parts-wrap">
        {parts.map((part, i) => (
          <div
            key={i}
            className={`ca-part ${visibleParts.includes(i) ? 'visible' : ''}`}
            style={{ '--i': i }}
          >
            <div className="ca-part-img-wrap">
              <img
                src={part.img}
                alt={part.label}
                onError={e => { e.target.style.display = 'none'; }}
              />
            </div>
            <div className="ca-part-connector">
              {i < parts.length - 1 && <div className="ca-connector-line" />}
            </div>
            <div className="ca-part-label">
              <span className="ca-part-num">0{i + 1}</span>
              <span>{part.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetailsPage({ lang }) {
  const t = PRODUCT_DETAILS_CONTENT[lang] || PRODUCT_DETAILS_CONTENT['en'];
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
        <ShapesGrid lang={lang} />
        <h2 className="pd-section-title" style={{ marginTop: 60 }}>{t.heightTitle}</h2>
        <div className="pd-graph">
          <img src="images/GRAPHE-600x338.webp" alt={t.heightTitle}
            onError={e => { e.target.style.display = 'none'; }} />
        </div>
      </div>

      <CanAssembly lang={lang} />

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
            </div>
            <div className="pd-right-features">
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