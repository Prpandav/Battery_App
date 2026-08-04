import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_YEAR, FOOTER_LINKS } from '../../constants';

export function Footer() {
  return (
    <footer className="bg-[#2a332a] text-[#eaf3e7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-white mb-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00d26a] text-[#00210b]">
                <Zap className="w-4 h-4" />
              </span>
              <span className="text-base">{APP_NAME}</span>
            </Link>
            <p className="text-sm text-[#bbcbba] leading-relaxed">{APP_TAGLINE}.</p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((l) => (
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

          {/* Support Links */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.support.map((l) => (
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

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-mono font-medium tracking-widest uppercase text-[#2fe378] mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <Mail className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0" />
                info@devlithium.in
              </li>
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <Phone className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0" />
                <a href="tel:+917229059071" className="hover:text-white transition-colors">+91 7229059071</a>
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
          <Link
            to="/privacy"
            className="text-xs text-[#6c7b6c] hover:text-[#bbcbba] transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
