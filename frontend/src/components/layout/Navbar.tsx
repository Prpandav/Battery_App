import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, APP_NAME, ROUTES } from '../../constants';
import { cn } from '../../utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#dce5d9]'
          : 'bg-white border-b border-[#dce5d9]',
      )}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2 font-bold text-[#151e16] hover:text-[#006d34] transition-colors shrink-0"
          >
            <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg object-contain" />
            <span className="text-sm sm:text-base leading-tight whitespace-nowrap">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-[#e7f1e4] text-[#006d34]'
                      : 'text-[#3c4a3d] hover:bg-[#f3fcef] hover:text-[#006d34]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to={ROUTES.CONTACT}
              className="px-4 py-2 rounded-lg border border-[#bbcbba] text-sm font-medium text-[#151e16] hover:bg-[#f3fcef] transition-colors"
            >
              Contact
            </Link>
            <Link
              to={ROUTES.PRODUCTS}
              className="px-4 py-2 rounded-lg bg-[#006d34] text-white text-sm font-medium hover:bg-[#005a2b] transition-colors"
            >
              View Products
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg hover:bg-[#f3fcef] active:scale-95 transition-all text-[#151e16]"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#dce5d9] bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-lg">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#e7f1e4] text-[#006d34]'
                      : 'text-[#3c4a3d] hover:bg-[#f3fcef]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[#dce5d9]">
              <Link
                to={ROUTES.CONTACT}
                className="px-4 py-3 rounded-lg border border-[#bbcbba] text-sm font-medium text-center text-[#151e16] hover:bg-[#f3fcef] transition-colors"
              >
                Contact
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className="px-4 py-3 rounded-lg bg-[#006d34] text-white text-sm font-medium text-center hover:bg-[#005a2b] transition-colors"
              >
                View Products
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
