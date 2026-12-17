import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero.js';
import ErrorList from '../components/ErrorList.js';
import { useAuth } from '../context/AuthContext.js';
import { addReservation } from '../lib/storage.js';
import { EMAIL_RE } from '../lib/validation.js';

const GUEST_OPTIONS = Array.from({ length: 10 }, (_, i) => i + 1);

function validate(form) {
  const errors = [];
  if (!form.name || form.name.length > 100) errors.push('Укажите имя');
  if (!EMAIL_RE.test(form.email)) errors.push('Укажите корректный email');
  if (!/^[+\d\s()-]{6,30}$/.test(form.phone)) errors.push('Укажите корректный телефон');
  if (!Number.isInteger(form.guests) || form.guests < 1 || form.guests > 20) errors.push('Гостей: от 1 до 20');
  const when = new Date(`${form.date}T${form.time}`);
  if (Number.isNaN(when.getTime())) errors.push('Укажите дату и время');
  else if (when < new Date()) errors.push('Дата должна быть в будущем');
  if (form.comment.length > 500) errors.push('Комментарий до 500 символов');
  return { errors, when };
}

export default function Reservation() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    guests: 2,
    date: '',
    time: '19:00',
    comment: '',
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      guests: Number(form.guests),
      comment: form.comment.trim(),
    };
    const { errors: errs, when } = validate(clean);
    setErrors(errs);
    if (errs.length) {
      navigate('/reservation', { replace: true }); // убрать прошлое сообщение об успехе
      return;
    }

    addReservation({
      userId: user ? user.id : null,
      name: clean.name,
      email: clean.email,
      phone: clean.phone,
      guests: clean.guests,
      reservedAt: when.toISOString(),
      comment: clean.comment || null,
    });

    const flash = { type: 'success', text: 'Столик забронирован! Мы ждём вас.' };
    if (user) {
      navigate('/profile', { state: { flash } });
    } else {
      setForm((f) => ({ ...f, phone: '', date: '', comment: '' }));
      navigate('/reservation', { replace: true, state: { flash } });
    }
  };

  return (
    <>
      <PageHero title="Book a table" subtitle="Reserve your table and we'll have it ready for you" />
      <section className="section">
        <div className="container narrow">
          <ErrorList errors={errors} />
          <form className="form card" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <label>Name
                <input name="name" required maxLength={100} value={form.name} onChange={update('name')} />
              </label>
              <label>Email
                <input name="email" type="email" required value={form.email} onChange={update('email')} />
              </label>
              <label>Phone
                <input name="phone" type="tel" required placeholder="+7 900 000-00-00" value={form.phone} onChange={update('phone')} />
              </label>
              <label>Guests
                <select name="guests" value={form.guests} onChange={update('guests')}>
                  {GUEST_OPTIONS.map((i) => (
                    <option key={i} value={i}>{i} {i === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </label>
              <label>Date
                <input name="date" type="date" required value={form.date} onChange={update('date')} />
              </label>
              <label>Time
                <input name="time" type="time" required value={form.time} onChange={update('time')} />
              </label>
            </div>
            <label>Comment (optional)
              <textarea name="comment" rows={3} maxLength={500} value={form.comment} onChange={update('comment')} />
            </label>
            <button type="submit" className="btn btn-dark btn-block">Book now</button>
            {!user && (
              <p className="muted small center">
                <Link to="/login">Log in</Link> to see all your reservations in your account.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
