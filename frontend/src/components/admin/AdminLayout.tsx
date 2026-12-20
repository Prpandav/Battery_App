import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { COMPANY_INFO, ROUTES } from '../../constants';

const NAV_ITEMS = [
  { path: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { path: ROUTES.ADMIN_PRODUCTS, icon: Package, label: 'Products', exact: false },
  { path: ROUTES.ADMIN_INQUIRIES, icon: MessageSquare, label: 'Inquiries', exact: false },
] as const;

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { admin, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const adminInitial = (admin?.name?.trim()?.[0] || 'A').toUpperCase();

  return (
    <div className="min-h-[100dvh] bg-[#f3fcef] flex flex-col lg:flex-row overflow-x-clip">
      {/* ── Mobile / Tablet Sticky Header ──────────────────────────────────── */}
      <header className="lg:hidden sticky top-0 z-40 h-14 bg-[#151e16] text-white border-b border-[#2a382c] px-4 flex items-center justify-between shadow-sm">
        <Link
          to={ROUTES.ADMIN_DASHBOARD}
          className="flex items-center gap-2.5 min-w-0"
        >
          <img
            src="/logo.png"
            alt={`${COMPANY_INFO.name} Logo`}
            className="w-8 h-8 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div className="min-w-0 flex items-center gap-2">
            <span className="text-sm font-bold text-white truncate">
              {COMPANY_INFO.shortName}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-[#00d26a]/15 text-[#00d26a] text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0">
              Admin
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close admin menu' : 'Open admin menu'}
          aria-expanded={isMobileMenuOpen}
          className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-[#e7f1e4] hover:bg-white/10 active:scale-95 transition-all"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer Backdrop + Menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <nav
            aria-label="Admin navigation"
            className="bg-[#151e16] text-white border-b border-[#2a382c] shadow-2xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto px-4 py-4 space-y-4 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Signed-in Pill */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="w-9 h-9 rounded-full bg-[#00d26a] text-[#151e16] flex items-center justify-center text-sm font-bold shrink-0">
                {adminInitial}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {admin?.name || 'Admin'}
                </p>
                {admin?.email && (
                  <p className="text-xs text-[#bbcbba] truncate">{admin.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-1">
              {NAV_ITEMS.map(({ path, icon: Icon, label, exact }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={exact}
                  className={({ isActive }) =>
                    `min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                        : 'text-[#e7f1e4] hover:bg-white/10'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-1">
              <a
                href={ROUTES.HOME}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#bbcbba] hover:bg-white/10 hover:text-white transition-colors"
              >
                <span>View Live Site</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
              <button
                type="button"
                onClick={logout}
                className="min-h-[44px] w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#ffdad6] hover:bg-[#ba1a1a]/25 hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                Sign Out
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* ── Desktop Sticky Sidebar ─────────────────────────────────────────── */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-[#151e16] text-white border-r border-[#2a382c] sticky top-0 h-[100dvh]">
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-white/10 flex items-center">
          <Link
            to={ROUTES.ADMIN_DASHBOARD}
            className="flex items-center gap-2.5 min-w-0"
          >
            <img
              src="/logo.png"
              alt={`${COMPANY_INFO.name} Logo`}
              className="w-9 h-9 rounded-full bg-white p-0.5 object-contain shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-white leading-tight truncate">
                {COMPANY_INFO.shortName}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#00d26a]">
                Admin Console
              </p>
            </div>
          </Link>
        </div>

        {/* User Profile Card */}
        <div className="p-4">
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="w-8 h-8 rounded-full bg-[#00d26a] text-[#151e16] flex items-center justify-center text-xs font-bold shrink-0">
              {adminInitial}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {admin?.name || 'Admin'}
              </p>
              {admin?.email && (
                <p className="text-[11px] text-[#bbcbba] truncate">{admin.email}</p>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin navigation" className="flex-1 px-4 space-y-1 overflow-y-auto">
          <p className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-[#bbcbba]/70">
            Workspace
          </p>
          {NAV_ITEMS.map(({ path, icon: Icon, label, exact }) => (
            <NavLink
              key={path}
              to={path}
              end={exact}
              className={({ isActive }) =>
                `min-h-[42px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                    : 'text-[#e7f1e4] hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Utility Links */}
        <div className="p-4 border-t border-white/10 space-y-1">
          <a
            href={ROUTES.HOME}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-[#bbcbba] hover:bg-white/10 hover:text-white transition-colors"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <button
            type="button"
            onClick={logout}
            className="min-h-[42px] w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#ffdad6] hover:bg-[#ba1a1a]/25 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ──────────────────────────────────────────────── */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-[1280px]">{children}</div>
      </main>
    </div>
  );
}
