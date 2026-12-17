import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo">Food<span>Zero</span></Link>
          <p className="muted">Healthy food made with love from local, seasonal ingredients.</p>
        </div>
        <div>
          <h4>Address</h4>
          <p className="muted">570 8th Ave, New York, NY 10018</p>
        </div>
        <div>
          <h4>Book a table</h4>
          <p className="muted">+1 (212) 555-0147<br />hello@foodzero.com</p>
        </div>
        <div>
          <h4>Opening hours</h4>
          <p className="muted">Mon–Fri 9:00–23:00<br />Sat–Sun 10:00–00:00</p>
        </div>
      </div>
      <div className="container footer-bottom muted">
        © {new Date().getFullYear()} FoodZero. All rights reserved.
      </div>
    </footer>
  );
}
