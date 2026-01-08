import { useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = authService.onAuthChange((user, isAdminUser) => {
      setIsAuthenticated(!!user && isAdminUser);
      setIsAdmin(isAdminUser);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const result = await authService.login(email, password);
    if (result.success) {
      setIsAuthenticated(true);
      setIsAdmin(true);
    }
    return result;
  };

  const logout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  return { isAuthenticated, isAdmin, checkingAuth, login, logout };
};