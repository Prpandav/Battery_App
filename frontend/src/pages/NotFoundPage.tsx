import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Home,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import {
  BATTERY_STANDARDS,
  CANONICAL_CATEGORIES,
  COMPANY_INFO,
  ROUTES,
} from '../constants';
import { getWhatsAppLink } from '../utils';

const QUICK_LINKS = [
  {
    icon: BatteryCharging,
    title: 'Browse Batteries',
    desc: `View ${BATTERY_STANDARDS.chemistry} packs across our live catalog.`,
    to: ROUTES.PRODUCTS,
  },
  {
    icon: Wrench,
    title: CANONICAL_CATEGORIES[4].label,
    desc: 'Tell us your voltage, Ah capacity, and box size.',
    to: ROUTES.CUSTOM_BUILD,
  },
  {
    icon: ShieldCheck,
    title: 'Warranty & Support',
    desc: 'Check coverage rules or send a quick claim query.',
    to: ROUTES.WARRANTY,
  },
];

export default function NotFoundPage() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(ROUTES.HOME);
    }
  };

  return (
    <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-20">
      <div className="rounded-3xl bg-white border border-[#dce5d9] p-6 sm:p-10 shadow-sm text-center animate-fade-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold uppercase tracking-wider mb-5">
          <span className="w-2 h-2 rounded-full bg-[#00d26a]" />
          Error 404 • Page Not Found
        </div>

        <p
          aria-hidden="true"
          className="text-6xl sm:text-8xl font-mono font-bold tracking-tight text-[#006d34]/15 leading-none mb-2 select-none"
        >
          404
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight mb-3">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-sm sm:text-base text-[#6c7b6c] max-w-md mx-auto leading-relaxed mb-7">
          This link may be old, mistyped, or moved. Use one of the quick links below to get back
          on track.
        </p>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap justify-center gap-3 mb-9">
          <Link
            to={ROUTES.HOME}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#006d34] text-white text-sm font-semibold hover:bg-[#005a2b] active:scale-[0.98] transition-all shadow-sm"
          >
            <Home className="w-4 h-4" />
            Go to Home Page
          </Link>
          <button
            type="button"
            onClick={handleGoBack}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#bbcbba] bg-white text-[#151e16] text-sm font-semibold hover:bg-[#f3fcef] active:scale-[0.98] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        {/* Helpful Recovery Links */}
        <div className="pt-7 border-t border-[#eef5ec] text-left">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#006d34] text-center mb-4">
            Popular Pages
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_LINKS.map(({ icon: Icon, title, desc, to }) => (
              <Link
                key={title}
                to={to}
                className="group rounded-2xl bg-[#f9fdf7] border border-[#dce5d9] hover:border-[#006d34] hover:bg-white p-4 transition-all active:scale-[0.99] flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#e7f1e4] flex items-center justify-center text-[#006d34] group-hover:bg-[#006d34] group-hover:text-white transition-colors mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-sm font-bold text-[#151e16] group-hover:text-[#006d34] transition-colors mb-1">
                    {title}
                  </h2>
                  <p className="text-xs text-[#6c7b6c] leading-relaxed">{desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#006d34]">
                  Open
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}

            <a
              href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I need help finding a battery on your site.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#151e16] border border-[#2a382c] hover:border-[#00d26a] p-4 transition-all active:scale-[0.99] flex flex-col justify-between text-white"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#25D366] flex items-center justify-center text-white mb-3">
                  <WhatsAppIcon className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-bold text-white mb-1">WhatsApp Help</h2>
                <p className="text-xs text-[#bbcbba] leading-relaxed">
                  Chat directly with our {COMPANY_INFO.city} team if you need guidance.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#00d26a]">
                Message Us
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
