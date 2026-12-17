import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Flash from './components/Flash.js';
import { useAuth } from './context/AuthContext.js';
import Home from './pages/Home.js';
import Menu from './pages/Menu.js';
import About from './pages/About.js';
import Reservation from './pages/Reservation.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import Profile from './pages/Profile.js';
import NotFound from './pages/NotFound.js';

const TITLES = {
  '/': 'FoodZero — Healthy Eating',
  '/menu': 'Menu — FoodZero',
  '/about': 'About — FoodZero',
  '/reservation': 'Book a table — FoodZero',
  '/login': 'Log in — FoodZero',
  '/register': 'Sign up — FoodZero',
  '/profile': 'My account — FoodZero',
};

function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, flash: { type: 'info', text: 'Войдите, чтобы продолжить' } }}
      />
    );
  }
  return children;
}

function GuestOnly({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/profile" replace /> : children;
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || 'Not found — FoodZero';
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <Flash />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
          <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
          <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
