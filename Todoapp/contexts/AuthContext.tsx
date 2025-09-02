import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  currentUser: { email: string } | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<{ email: string } | null>(null);

  // Basit test kullanıcısı
  const TEST_USER = { email: 'admin@test.com', password: '1' } as const;

  const value = useMemo(
    () => ({
      isAuthenticated,
      currentUser,
      login: (email: string, password: string) => {
        const ok = email.trim().toLowerCase() === TEST_USER.email && password === TEST_USER.password;
        if (ok) {
          setIsAuthenticated(true);
          setCurrentUser({ email: TEST_USER.email });
          return true;
        }
        return false;
      },
      logout: () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
      },
    }),
    [isAuthenticated, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
