import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { COMPANY_INFO, ROUTES } from '../../constants';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ErrorMessage } from '../../components/ui/ErrorMessage';

const PANEL_HIGHLIGHTS = [
  'Manage live products, pricing & stock status',
  'Upload and reorder multi-angle gallery photos',
  'Track contact, partner & custom build leads',
];

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email.trim(), password);
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to log in. Please check your details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#f3fcef] flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-[920px] grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#dce5d9] bg-white shadow-xl animate-fade-slide-up">
        {/* Left Brand Panel (Desktop) */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#151e16] text-white p-8 flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#00d26a]/15 blur-2xl"
          />

          <div className="relative">
            <div className="flex items-center gap-3 mb-7">
              <img
                src="/logo.png"
                alt={`${COMPANY_INFO.name} Logo`}
                className="w-11 h-11 rounded-full bg-white p-1 object-contain shrink-0"
              />
              <div>
                <p className="text-sm font-bold text-white leading-tight">{COMPANY_INFO.name}</p>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#00d26a]">
                  Admin Portal
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold leading-snug mb-3">
              Manage your catalog &amp; leads in one place.
            </h2>
            <p className="text-xs text-[#bbcbba] leading-relaxed mb-6">
              Secure dashboard for the {COMPANY_INFO.city} operations team.
            </p>

            <ul className="space-y-3">
              {PANEL_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-[#e7f1e4]">
                  <CheckCircle2 className="w-4 h-4 text-[#00d26a] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="relative text-[11px] font-mono text-[#bbcbba]/80 pt-6 border-t border-white/10">
            {COMPANY_INFO.location}
          </p>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          {/* Mobile Brand Header */}
          <div className="lg:hidden flex items-center gap-3 mb-6 pb-5 border-b border-[#eef5ec]">
            <img
              src="/logo.png"
              alt={`${COMPANY_INFO.name} Logo`}
              className="w-10 h-10 rounded-full bg-[#f3fcef] border border-[#dce5d9] p-1 object-contain shrink-0"
            />
            <div>
              <p className="text-sm font-bold text-[#151e16] leading-tight">{COMPANY_INFO.name}</p>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#006d34]">
                Admin Portal
              </p>
            </div>
          </div>

          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[10px] font-mono font-semibold uppercase tracking-wider mb-3">
              <Lock className="w-3 h-3" />
              Protected Access
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Admin Sign In
            </h1>
            <p className="text-sm text-[#6c7b6c] mt-1">
              Sign in with your administrator email and password.
            </p>
          </div>

          {error && <ErrorMessage message={error} className="mb-5" />}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              autoComplete="email"
            />

            <div className="flex flex-col gap-1.5 w-full">
              <label htmlFor="admin-password" className="text-sm font-medium text-[#151e16]">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-[#bbcbba] bg-white px-4 py-2.5 pr-12 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c] transition-colors duration-150 focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg flex items-center justify-center text-[#6c7b6c] hover:text-[#151e16] hover:bg-[#f3fcef] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#eef5ec] flex items-center justify-between gap-2 text-xs">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-1.5 font-semibold text-[#006d34] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <span className="font-mono text-[#6c7b6c] hidden sm:inline">
              {COMPANY_INFO.city} Operations
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
