import { useState } from 'react';
import './FloatingContact.css';

function FloatingContact({ lang }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', notes: '' });
  const [errors, setErrors] = useState({});

  const labels = {
    en: {
      title: 'Interested to learn more?',
      sub: 'We are here to help!',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Company Email',
      notes: 'Optional Notes',
      submit: 'Submit',
      success: 'Thank you! We\'ll be in touch soon.',
    },
    fr: {
      title: 'Intéressé d\'en savoir plus ?',
      sub: 'Nous sommes là pour vous aider !',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail professionnel',
      notes: 'Notes optionnelles',
      submit: 'Envoyer',
      success: 'Merci ! Nous vous contacterons bientôt.',
    },
    ar: {
      title: 'هل تريد معرفة المزيد؟',
      sub: 'نحن هنا للمساعدة!',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني المهني',
      notes: 'ملاحظات اختيارية',
      submit: 'إرسال',
      success: 'شكراً لك! سنتواصل معك قريباً.',
    },
  };

  const t = labels[lang] || labels.en;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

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
            <div dir="rtl" className="fc-header">
              <h3>{t.title}</h3>
              <p>{t.sub}</p>
            </div>
            <form dir="rtl" className="fc-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text" name="firstName"
                placeholder={t.firstName}
                value={form.firstName} onChange={handleChange}
                dir="rtl" className={errors.firstName ? 'error' : ''}
              />
              <input
                type="text" name="lastName"
                placeholder={t.lastName}
                value={form.lastName} onChange={handleChange}
               dir="rtl"  className={errors.lastName ? 'error' : ''}
              />
              <input
                type="email" name="email"
                placeholder={t.email}
                value={form.email} onChange={handleChange}
                dir="rtl"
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