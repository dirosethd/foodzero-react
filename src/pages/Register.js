import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ErrorList from '../components/ErrorList.js';
import { useAuth } from '../context/AuthContext.js';
import { findUserByEmail } from '../lib/storage.js';
import { EMAIL_RE } from '../lib/validation.js';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', password2: '' });
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const errs = [];
    if (!name || name.length > 100) errs.push('Укажите имя');
    if (!EMAIL_RE.test(email)) errs.push('Укажите корректный email');
    if (form.password.length < 8) errs.push('Пароль — минимум 8 символов');
    if (form.password !== form.password2) errs.push('Пароли не совпадают');
    if (!errs.length && findUserByEmail(email)) errs.push('Пользователь с таким email уже есть');
    setErrors(errs);
    if (errs.length) return;

    setBusy(true);
    await register({ name, email, password: form.password });
    navigate('/profile', { state: { flash: { type: 'success', text: `Добро пожаловать, ${name}!` } } });
  };

  return (
    <section className="auth">
      <div className="auth-card card">
        <h1>Create account</h1>
        <p className="muted">Join FoodZero in a few seconds</p>

        <ErrorList errors={errors} />

        <form className="form" onSubmit={handleSubmit} noValidate>
          <label>Name
            <input name="name" required maxLength={100} autoComplete="name" value={form.name} onChange={update('name')} />
          </label>
          <label>Email
            <input name="email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} />
          </label>
          <label>Password
            <input name="password" type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={update('password')} />
          </label>
          <label>Repeat password
            <input name="password2" type="password" required minLength={8} autoComplete="new-password" value={form.password2} onChange={update('password2')} />
          </label>
          <button type="submit" className="btn btn-dark btn-block" disabled={busy}>Sign up</button>
        </form>
        <p className="muted small center">Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </section>
  );
}
