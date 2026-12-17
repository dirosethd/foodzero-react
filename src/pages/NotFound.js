import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="auth">
      <div className="auth-card card center">
        <h1 className="big-code">404</h1>
        <p>Страница не найдена</p>
        <Link to="/" className="btn btn-dark">Go home</Link>
      </div>
    </section>
  );
}
