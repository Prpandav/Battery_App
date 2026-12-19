import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import {
  APP_NAME,
  APP_TAGLINE,
  APP_YEAR,
  COMPANY_INFO,
  FOOTER_LINKS,
  ROUTES,
} from '../../constants';
import { getWhatsAppLink } from '../../utils';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Footer() {
  return (
    <footer className="bg-[#2a332a] text-[#eaf3e7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 pt-10 pb-24 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to={ROUTES.HOME} className="flex items-center gap-2 font-bold text-white mb-3">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg  text-white" />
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
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <WhatsAppIcon className="w-4 h-4 mt-0.5 text-[#2fe378]" />
                <a
                  href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I have an enquiry.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#bbcbba]">
                <MapPin className="w-4 h-4 mt-0.5 text-[#2fe378] shrink-0" />
                {COMPANY_INFO.location}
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
