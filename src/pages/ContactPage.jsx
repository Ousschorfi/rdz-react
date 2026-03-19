import { useState, useEffect, useCallback } from 'react';
import { CONTACT_PRODUCTS, translations } from '../data/data';
import './ContactPage.css';

const RECAPTCHA_SITE_KEY = '6Ld8pY8sAAAAAHfWk5WnKIbx_fDosrY_A8hwO_I_'; 

function ContactPage({ lang }) {
  const t = translations[lang].contact;
  const [form, setForm] = useState({ name: '', email: '', phone: '', product: '', role: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { setErrors({}); }, [lang]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

    const validate = () => {
      const e = {};
      if (!form.name.trim()) e.name = t.errors.name;
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = t.errors.email;
      if (!form.phone.trim()) e.phone = lang === 'fr' ? 'Le numéro de téléphone est requis.' : lang === 'ar' ? 'رقم الهاتف مطلوب.' : 'Phone number is required.';
      if (!form.role) e.role = t.errors.role;
      if (!form.message.trim()) e.message = t.errors.message;
      return e;
    };

  const handleSubmit = useCallback(async (e) => {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length > 0) { setErrors(errs); return; }

  setSubmitting(true);

  try {
    // Get reCAPTCHA v3 token
    const token = await new Promise((resolve, reject) => {
      if (!window.grecaptcha) { reject(new Error('reCAPTCHA not loaded')); return; }
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute(RECAPTCHA_SITE_KEY, { action: 'contact_form' })
          .then(resolve)
          .catch(reject);
      });
    });

    // Send to your PHP script
    const res = await fetch('/send-mail.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:    form.name,
        email:   form.email,
        phone:   form.phone,
        product: form.product,
        role:    form.role,
        message: form.message,
        recaptcha_token: token,
      }),
    });

    const result = await res.json();

    if (result.success) {
      setSent(true);
    } else {
      throw new Error(result.message || 'Server error');
    }

  } catch (err) {
    console.error('Submit error:', err);
    setErrors({
      message: lang === 'ar'
        ? 'فشل الإرسال. يرجى المحاولة مرة أخرى.'
        : lang === 'fr'
        ? "L'envoi a échoué. Veuillez réessayer."
        : 'Failed to send. Please try again.',
    });
  } finally {
    setSubmitting(false);
  }
}, [form, lang]);
  return (
    <>
      <div className="inner-hero">
        <img src="images/contact_banner.webp" alt="Contact"
          onError={e => { e.target.style.background = '#0d1f4e'; }} />
        <div className="inner-hero-text">
          <h2>{t.heroTitle}</h2>
          <div className="breadcrumb">{t.breadcrumb}</div>
        </div>
      </div>

      <div className="contact-layout">
        <div className="contact-form-area">
          <span className="section-label">{t.label}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="contact-sub">{t.sub}</p>

          {sent ? (
            <div className="form-success">
              <i className="bi bi-check-circle-fill" />
              <div>
                <strong>{t.successTitle}</strong>
                <p>{t.successSub}</p>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <input type="text" name="name" placeholder={t.namePlaceholder}
                    value={form.name} onChange={handleChange}
                    className={errors.name ? 'error' : ''} />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <input type="email" name="email" placeholder={t.emailPlaceholder}
                    value={form.email} onChange={handleChange}
                    className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

            <div className="form-row">
              <div  className="form-field">
                <input type="tel" name="phone" placeholder={t.phonePlaceholder}
                  value={form.phone} onChange={handleChange}
                  className={errors.phone ? 'error' : ''} />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
                <div className="form-field">
                  <select name="product" value={form.product} onChange={handleChange}>
                    <option value="">{t.productPlaceholder}</option>
                    {CONTACT_PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <select name="role" value={form.role} onChange={handleChange}
                  className={errors.role ? 'error' : ''}>
                  <option value="">{t.rolePlaceholder}</option>
                  {t.roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                {errors.role && <span className="field-error">{errors.role}</span>}
              </div>

              <div className="form-field">
                <textarea name="message" placeholder={t.messagePlaceholder}
                  value={form.message} onChange={handleChange}
                  className={errors.message ? 'error' : ''} />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              {/* reCAPTCHA v3 notice */}
              <div className="recaptcha-notice">
                <img
                  src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                  alt="reCAPTCHA"
                  className="recaptcha-logo"
                  onClick={() => {
                    const badge = document.querySelector('.grecaptcha-badge');
                    if (badge) {
                      const isVisible = badge.style.opacity === '1';
                      badge.style.opacity = isVisible ? '0' : '1';
                      badge.style.visibility = isVisible ? 'hidden' : 'visible';
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                  title="Show reCAPTCHA"
                />
                <div className="recaptcha-text">
                  <span>
                    {lang === 'ar'
                      ? 'هذا الموقع محمي بـ reCAPTCHA من Google.'
                      : lang === 'fr'
                      ? 'Ce site est protégé par reCAPTCHA de Google.'
                      : 'This site is protected by reCAPTCHA.'}
                  </span>
                  <span>
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                      {lang === 'ar' ? 'الخصوصية' : lang === 'fr' ? 'Confidentialité' : 'Privacy'}
                    </a>
                    {' · '}
                    <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">
                      {lang === 'ar' ? 'الشروط' : lang === 'fr' ? 'Conditions' : 'Terms'}
                    </a>
                  </span>
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting
                  ? (lang === 'ar' ? 'جارٍ الإرسال...' : lang === 'fr' ? 'Envoi en cours...' : 'Sending...')
                  : <>{t.submitBtn} <i className="bi bi-send" style={{ marginLeft: 8 }} /></>
                }
              </button>
            </form>
          )}
        </div>

        <div>
          <div className="contact-info-area">
            <h3>{t.infoTitle}</h3>
            {[
              { icon: 'bi-geo-alt', label: t.address, val: t.addressVal, href: 'https://maps.app.goo.gl/eU2bHmusHYX8QgZQ9' },
              { icon: 'bi-telephone', label: t.phone, val: '023 842 911', href: 'tel:023842911' },
              { icon: 'bi-envelope', label: t.email, val: 'info@rdz-aerosol.com', href: 'mailto:info@rdz-aerosol.com' },
              { icon: 'bi-clock', label: t.hours, val: t.hoursVal },
            ].map((item, i) => (
              <div key={i} className="info-item">
                <div className="info-icon"><i className={`bi ${item.icon}`} /></div>
                <div>
                  <strong>{item.label}</strong>
                  {item.href
                    ? <a href={item.href} dir="ltr"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer">{item.val}</a>
                    : <span style={{ whiteSpace: 'pre-line' }}>{item.val}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          <iframe
            className="contact-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.52603028565!2d3.3694832!3d36.7339406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e5dd5af59c92b%3A0xd33ebe346e0aa6f3!2sSARL%20REINE%20DES%20ZIBAN!5e0!3m2!1sen!2sdz!4v1715980100000"
            title="RDZ Location" allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

     {/* DECORATIVE CAN BANNER */}
      <div className="contact-can-banner">
        <div className="contact-can-banner-inner">
          <div className="contact-can-text">
            <span className="section-label">
              {lang === 'ar' ? 'منتجاتنا' : lang === 'fr' ? 'Nos produits' : 'Our Products'}
            </span>
            <h2>
              {lang === 'ar' ? 'صُنع بدقة، مصمم ليدوم'
                : lang === 'fr' ? 'Fabriqué avec précision, conçu pour durer'
                : 'Crafted with Precision, Designed to Last'}
            </h2>
            <p>
              {lang === 'ar' ? 'اكتشف مجموعتنا الكاملة من علب الأيروسول المخصصة.'
                : lang === 'fr' ? 'Découvrez notre gamme complète de boîtes aérosol sur mesure.'
                : 'Discover our full range of custom aluminum aerosol cans.'}
            </p>
          </div>
          <div className="contact-can-img">
            <img src="images/products/05.webp" alt="RDZ Premium Can"
              onError={e => { e.target.style.display = 'none'; }} />
          </div>
        </div>
      </div>
    </> 
  );

}

export default ContactPage;