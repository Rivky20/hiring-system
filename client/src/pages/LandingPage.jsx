import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import styles from './LandingPage.module.css';

const LS_KEY = 'screenai_current_candidate';

export default function LandingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    localStorage.setItem(LS_KEY, JSON.stringify(form));
    navigate('/interview');
  }

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    };
  }

  return (
    <div className={styles.page}>
      <AppHeader />
      <div className={styles.body}>
      <div className={styles.card}>
        <div className={styles.logo}>ScreenAI</div>
        <h1 className={styles.title}>Welcome to your interview</h1>
        <p className={styles.subtitle}>Please fill in your details to begin</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Field
            label="Full Name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            error={errors.fullName}
            placeholder="Your full name"
          />
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            placeholder="you@example.com"
          />
          <Field
            label="Phone"
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            error={errors.phone}
            placeholder="+972-50-000-0000"
          />
          <button type="submit" className={styles.submit}>
            Start Interview →
          </button>
        </form>
      </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
