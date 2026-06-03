import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants';
import { PageSpinner } from '../ui/Spinner';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Wraps admin-only routes.
 * - While auth is initializing (token validation on mount): shows a full-page spinner.
 * - If not authenticated: redirects to /admin/login, preserving the attempted URL in state.
 * - If authenticated: renders children.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return <PageSpinner />;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.ADMIN_LOGIN}
        state={{ from: location }}
        replace
      />
    );
  }

  return <>{children}</>;
}
