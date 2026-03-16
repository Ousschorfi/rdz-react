import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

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
      <Navbar page={page} setPage={setPage} lang={lang} setLang={setLang} />
      {pages[page]}
      <Footer setPage={setPage} lang={lang} />
      <ScrollTop />
    </div>
  );
}

export default App;