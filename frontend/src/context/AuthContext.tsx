import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Admin } from '../types';
import { adminAuthService } from '../services/adminService';

// ─── Types ────────────────────────────────────────────────────────────────────

interface AuthContextValue {
  admin: Admin | null;
  isAuthenticated: boolean;
  /** True while the initial token validation is in progress on mount */
  isInitializing: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  /**
   * On mount: if a token exists in localStorage, validate it by fetching /auth/me.
   * This handles page refreshes without losing the session.
   */
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      setIsInitializing(false);
      return;
    }

    adminAuthService
      .getMe()
      .then((fetchedAdmin) => {
        setAdmin(fetchedAdmin);
      })
      .catch(() => {
        // Token is stale or invalid — clean up silently
        localStorage.removeItem('adminToken');
      })
      .finally(() => {
        setIsInitializing(false);
      });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { token, admin: fetchedAdmin } = await adminAuthService.login(email, password);
    localStorage.setItem('adminToken', token);
    setAdmin(fetchedAdmin);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
    // Hard redirect so any cached state is fully flushed
    window.location.href = '/admin/login';
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: admin !== null,
        isInitializing,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Internal hook (used by useAuth.ts) ───────────────────────────────────────

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used inside <AuthProvider>');
  }
  return ctx;
}
