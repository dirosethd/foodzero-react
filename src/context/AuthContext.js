import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import * as storage from '../lib/storage.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getSessionUser());

  const login = useCallback(async (email, password) => {
    const found = await storage.verifyUser(email, password);
    if (!found) throw new Error('Неверный email или пароль');
    storage.setSession(found.id);
    setUser(found);
    return found;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const created = await storage.createUser({ name, email, password });
    storage.setSession(created.id);
    setUser(created);
    return created;
  }, []);

  const logout = useCallback(() => {
    storage.setSession(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, register, logout }), [user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
