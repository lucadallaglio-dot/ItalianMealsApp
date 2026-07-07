// context/AuthContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { validateLogin } from '../services/auth';

type User = {
  email: string;
  name: string;
  avatarUri: string;
};

type AuthContextValue = {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    const found = validateLogin(email, password);
    if (found) {
      setUser({ email: found.email, name: found.name, avatarUri: found.avatarUri });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!user, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve essere usato dentro <AuthProvider>');
  return ctx;
}