import { useState, useEffect } from 'react';
import { translations } from '../data/data';
import './Navbar.css';

function Navbar({ page, setPage, lang, setLang, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
      </div>

      <ul dir='ltr'className={`nav-links ${menuOpen ? 'open' : ''}`}>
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
        <li><button className={page === 'process' ? 'active' : ''} onClick={() => navigate('process')}>{t.process}</button></li>
        <li><button className={page === 'about' ? 'active' : ''} onClick={() => navigate('about')}>{t.about}</button></li>
        <li><button className={page === 'contact' ? 'active' : ''} onClick={() => navigate('contact')}>{t.contact}</button></li>
      </ul>

      <div className="nav-right">
        {/* THEME TOGGLE */}
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? (
            <i className="bi bi-moon-stars-fill" />
          ) : (
            <i className="bi bi-sun-fill" />
          )}
        </button>

        {/* LANG SWITCHER */}
        <div className="lang-switcher">
          <button className={lang === 'en' ? 'lang-btn active' : 'lang-btn'} onClick={() => setLang('en')} title="English">
            <img src="https://flagcdn.com/w20/gb.png" alt="English" width="20" height="14" />
            <span className="lang-label">EN</span>
          </button>
          <div className="lang-divider" />
          <button className={lang === 'fr' ? 'lang-btn active' : 'lang-btn'} onClick={() => setLang('fr')} title="Français">
            <img src="https://flagcdn.com/w20/fr.png" alt="Français" width="20" height="14" />
            <span className="lang-label">FR</span>
          </button>
          <div className="lang-divider" />
          <button className={lang === 'ar' ? 'lang-btn active' : 'lang-btn'} onClick={() => setLang('ar')} title="العربية">
            <img src="https://flagcdn.com/w20/dz.png" alt="العربية" width="20" height="14" />
            <span className="lang-label">AR</span>
          </button>
        </div>

        <div className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;