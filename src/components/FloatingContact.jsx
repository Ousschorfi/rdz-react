
import './FloatingContact.css';
import { labels } from '../data/data';
import { useState, useEffect } from 'react';

function FloatingContact({ lang }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', notes: '' });
  const [errors, setErrors] = useState({});

  

  const t = labels[lang] || labels.en;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const handleSubmit = e => {
    e.preventDefault();
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = '!';
    if (!form.lastName.trim()) errs.lastName = '!';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = '!';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSent(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => { setSent(false); setForm({ firstName: '', lastName: '', email: '', notes: '' }); }, 400);
  };

  return (
    <div dir="ltr" className="fc-wrap">
      {/* PANEL */}
      <div className={`fc-panel ${open ? 'open' : ''}`}>
        <button className="fc-close" onClick={handleClose}>✕</button>

        {sent ? (
          <div className="fc-success">
            <i className="bi bi-check-circle-fill" />
            <p>{t.success}</p>
          </div>
        ) : (
          <>
            <div dir="ltr" className="fc-header">
              <h3>{t.title}</h3>
              <p>{t.sub}</p>
            </div>
            <form dir="ltr" className="fc-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text" name="firstName"
                placeholder={t.firstName}
                value={form.firstName} onChange={handleChange}
                dir="ltr" className={errors.firstName ? 'error' : ''}
              />
              <input
                type="text" name="lastName"
                placeholder={t.lastName}
                value={form.lastName} onChange={handleChange}
               dir="ltr"  className={errors.lastName ? 'error' : ''}
              />
              <input
                type="email" name="email"
                placeholder={t.email}
                value={form.email} onChange={handleChange}
                dir="ltr"
                className={errors.email ? 'error' : ''}
              />
              <textarea
                name="notes"
                placeholder={t.notes}
                value={form.notes} onChange={handleChange}
                rows={4}
              />
              <button type="submit" className="fc-submit">{t.submit}</button>
            </form>
          </>
        )}
      </div>

      {/* TOGGLE BUTTON */}
      <button dir={lang === 'ar' ? 'rtl' : 'ltr'} className={`fc-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        {open
          ? <i className="bi bi-x-lg" />
          : <i className="bi bi-chat-dots-fill" />
        }
      </button>
    </div>
  );
}

export default FloatingContact;