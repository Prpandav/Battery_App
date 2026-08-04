import { Link } from 'react-router-dom';
import { Zap, Phone, MapPin } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_YEAR, FOOTER_LINKS, ROUTES } from '../../constants';

export function Footer() {
  return (
    <footer className="bg-[#2a332a] text-[#eaf3e7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-white mb-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00d26a] text-[#00210b]">
                <Zap className="w-4 h-4" />
              </span>
              <span className="text-base">{APP_NAME}</span>
            </Link>
            <p className="text-sm text-[#bbcbba] leading-relaxed">{APP_TAGLINE}.</p>
          </div>

          {/* Quick Links (spec §21) */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-[#bbcbba] hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications (spec §21) */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Applications
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.applications.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-[#bbcbba] hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (spec §21) */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <Phone className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0" />
                <a href="tel:+917229059071" className="hover:text-white transition-colors">
                  +91 7229059071
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                {/* WhatsApp icon */}
                <svg viewBox="0 0 24 24" className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z"/>
                </svg>
                <a
                  href="https://wa.me/917229059071?text=Hello%20DEV%20Lithium%20Battery%2C%20I%20have%20an%20enquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <MapPin className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0" />
                Surat, Gujarat, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#3c4a3d] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6c7b6c]">
            © {APP_YEAR} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to={ROUTES.PRIVACY}
              className="text-xs text-[#6c7b6c] hover:text-[#bbcbba] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to={ROUTES.CONTACT}
              className="text-xs text-[#6c7b6c] hover:text-[#bbcbba] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
