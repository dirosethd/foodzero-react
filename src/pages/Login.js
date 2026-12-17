import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ErrorList from '../components/ErrorList.js';
import { useAuth } from '../context/AuthContext.js';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await login(email.trim().toLowerCase(), password);
      navigate(location.state?.from || '/profile', { replace: true });
    } catch (err) {
      setErrors([err.message || 'Ошибка входа']);
      setBusy(false);
    }
  };

  return (
    <section className="auth">
      <div className="auth-card card">
        <h1>Welcome back</h1>
        <p className="muted">Log in to manage your reservations</p>

        <ErrorList errors={errors} />

        <form className="form" onSubmit={handleSubmit}>
          <label>Email
            <input name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>Password
            <input name="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button type="submit" className="btn btn-dark btn-block" disabled={busy}>Log in</button>
        </form>
        <p className="muted small center">No account? <Link to="/register">Sign up</Link></p>
      </div>
    </section>
  );
}
