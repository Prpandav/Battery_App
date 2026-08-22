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
  logout: () => Promise<void>;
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
   * On mount: check authentication status by trying to load the profile (/auth/me).
   * Cookies are sent automatically if present.
   */
  useEffect(() => {
    let cancelled = false;

    const checkAuth = async () => {
      try {
        const fetchedAdmin = await adminAuthService.getMe();
        if (!cancelled) setAdmin(fetchedAdmin);
      } catch {
        if (!cancelled) setAdmin(null);
      } finally {
        if (!cancelled) setIsInitializing(false);
      }
    };

    checkAuth();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { admin: fetchedAdmin } = await adminAuthService.login(email, password);
    setAdmin(fetchedAdmin);
  }, []);

  const logout = useCallback(async () => {
    try {
      await adminAuthService.logout();
    } catch (err) {
      console.warn('Backend logout cookie clear failed:', err);
    } finally {
      setAdmin(null);
      // Hard redirect so any cached state is fully flushed
      window.location.href = '/admin/login';
    }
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
