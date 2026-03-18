import { translations } from '../data/data';
import './Footer.css';

function Footer({ setPage, lang }) {
  const t = translations[lang].footer;
  const nav = translations[lang].nav;

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo" onClick={() => setPage('home')}>
            Reine des Zibans
          </div>
          <p>{t.description}</p>
        </div>

        <div className="footer-col">
          <h4>{t.nav}</h4>
          <button onClick={() => setPage('products')}>{nav.products}</button>
          <button onClick={() => setPage('process')}>{nav.process}</button>
          <button onClick={() => setPage('about')}>{nav.about}</button>
          <button onClick={() => setPage('contact')}>{nav.contact}</button>
          <button onClick={() => setPage('sustainability')}>{nav.sustainability}</button>
        </div>

        <div className="footer-col">
          <h4>{t.contact}</h4>
          <p dir="ltr"><i className="bi bi-geo-alt" /> National road no 5 Reghaïa-Alger</p>
          <a href="tel:023842911" dir="ltr"><i className="bi bi-telephone" /> 023 842 911</a>
          <a href="mailto:info@rdz-aerosol.com" dir="ltr"><i className="bi bi-envelope" /> info@rdz-aerosol.com</a>
          <p style={{ marginTop: 8 }}><i className="bi bi-clock" /> {t.hours}</p>
        </div>
      </div>

      <div dir="ltr" className="footer-bottom">{t.copyright}</div>
    </footer>
  );
}

export default Footer;