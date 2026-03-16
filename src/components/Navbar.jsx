import { useState, useEffect } from 'react';
import { translations } from '../data/data';
import './Navbar.css';

function Navbar({ page, setPage, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (p) => { setPage(p); setMenuOpen(false); };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo" onClick={() => navigate('home')}>
        <img src="images/logo.png" alt="Reine des Zibans Logo" className="nav-logo-img"
          onError={e => { e.target.style.display = 'none'; }} />
        <span className="nav-logo-text">RDZ</span>
      </div>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li className="dropdown">
          <button
            className={page === 'products' || page === 'sustainability' || page === 'productDetails' ? 'active' : ''}
            onClick={() => navigate('products')}
          >
            {t.products} <i className="bi bi-chevron-down" style={{ fontSize: 10 }} />
          </button>
          <div className="dropdown-menu">
            <button onClick={() => navigate('productDetails')}>{t.productsDetails}</button>
            <button onClick={() => navigate('sustainability')}>{t.sustainability}</button>
          </div>
        </li>
        <li>
          <button className={page === 'process' ? 'active' : ''} onClick={() => navigate('process')}>
            {t.process}
          </button>
        </li>
        <li>
          <button className={page === 'about' ? 'active' : ''} onClick={() => navigate('about')}>
            {t.about}
          </button>
        </li>
        <li>
          <button className={page === 'contact' ? 'active' : ''} onClick={() => navigate('contact')}>
            {t.contact}
          </button>
        </li>
      </ul>

      <div className="nav-right">
        <div className="lang-switcher">
          <button className={lang === 'en' ? 'lang-btn active' : 'lang-btn'} onClick={() => setLang('en')}>EN</button>
          <span>|</span>
          <button className={lang === 'fr' ? 'lang-btn active' : 'lang-btn'} onClick={() => setLang('fr')}>FR</button>
        </div>
        <div className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;