import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import FloatingContact from './components/FloatingContact';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';
import ProductsPage from './pages/ProductsPage';
import SustainabilityPage from './pages/SustainabilityPage';
import ContactPage from './pages/ContactPage';
import ProductDetailsPage from './pages/ProductDetailsPage';

function App() {
  const [page, setPage] = useState('home');
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState(
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setTheme(e.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const props = { setPage, lang };

  const pages = {
    home: <HomePage {...props} />,
    about: <AboutPage {...props} />,
    process: <ProcessPage {...props} />,
    products: <ProductsPage {...props} />,
    sustainability: <SustainabilityPage {...props} />,
    contact: <ContactPage {...props} />,
    productDetails: <ProductDetailsPage {...props} />,
  };

  return (
    <div>
      <Navbar page={page} setPage={setPage} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      {pages[page]}
      <Footer setPage={setPage} lang={lang} />
      <ScrollTop />
      <FloatingContact lang={lang} />
    </div>
  );
}

export default App;