// Хранилище данных в браузере (localStorage) вместо серверной базы данных.

const KEYS = {
  users: 'foodzero.users',
  session: 'foodzero.session',
  reservations: 'foodzero.reservations',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const nextId = (list) => list.reduce((max, x) => Math.max(max, x.id), 0) + 1;

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

const randomSalt = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

const publicUser = (u) => (u ? { id: u.id, email: u.email, name: u.name, createdAt: u.createdAt } : null);

// ---------- Пользователи ----------
export function findUserByEmail(email) {
  return read(KEYS.users, []).find((u) => u.email === email) || null;
}

export async function createUser({ name, email, password }) {
  const users = read(KEYS.users, []);
  const salt = randomSalt();
  const user = {
    id: nextId(users),
    email,
    name,
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString(),
  };
  write(KEYS.users, [...users, user]);
  return publicUser(user);
}

export async function verifyUser(email, password) {
  const user = findUserByEmail(email);
  if (!user) return null;
  const hash = await hashPassword(password, user.salt);
  return hash === user.passwordHash ? publicUser(user) : null;
}

// ---------- Сессия ----------
export function getSessionUser() {
  const id = read(KEYS.session, null);
  if (id == null) return null;
  return publicUser(read(KEYS.users, []).find((u) => u.id === id));
}

export function setSession(userId) {
  if (userId == null) localStorage.removeItem(KEYS.session);
  else write(KEYS.session, userId);
}

// ---------- Бронирования ----------
export function addReservation(reservation) {
  const list = read(KEYS.reservations, []);
  const item = { ...reservation, id: nextId(list), createdAt: new Date().toISOString() };
  write(KEYS.reservations, [...list, item]);
  return item;
}

export function getReservationsByUser(userId) {
  return read(KEYS.reservations, [])
    .filter((r) => r.userId === userId)
    .sort((a, b) => new Date(b.reservedAt) - new Date(a.reservedAt));
}
