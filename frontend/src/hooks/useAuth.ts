import { useAuthContext } from '../context/AuthContext';

/**
 * Convenience hook for consuming the admin auth context.
 * Throws if used outside <AuthProvider>.
 *
 * @example
 * const { admin, isAuthenticated, login, logout } = useAuth();
 */
export function useAuth() {
  return useAuthContext();
}
