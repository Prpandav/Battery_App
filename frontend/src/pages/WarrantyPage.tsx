import { Link } from 'react-router-dom';
import { CheckCircle2, Phone, AlertTriangle, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { APP_NAME, APP_YEAR, ROUTES, WHATSAPP_CONFIG } from '../constants';
import { getWhatsAppLink } from '../utils';

const WARRANTY_POINTS = [
  'Warranty applies to manufacturing defects in the battery pack and BMS under normal operating conditions.',
  'Warranty does not cover physical damage, water damage, misuse, incorrect charging, or modifications made by the customer.',
  'Using an incorrect charger or charging voltage voids the warranty.',
  'Warranty is valid only for the original purchaser and is non-transferable.',
  'To claim warranty, contact DEV Lithium Battery via WhatsApp or phone with a description of the issue.',
  'DEV Lithium Battery will assess the issue and determine whether it qualifies as a warranty claim.',
  'Warranty periods vary by product. The warranty period applicable to your battery is specified at the time of purchase.',
];

const SUPPORT_ITEMS = [
  {
    title: 'Charger Compatibility',
    desc: 'Guidance on choosing the correct charger voltage for your LiFePO₄ battery pack.',
  },
  {
    title: 'Battery Usage',
    desc: 'Clear advice on proper usage, charging, and storage of your battery pack.',
  },
  {
    title: 'Warranty Claims',
    desc: 'Fast help with checking and processing warranty claims for manufacturing issues.',
  },
  {
    title: 'Technical Questions',
    desc: 'Support for voltage, capacity, BMS cut-off behavior, and bike or pump fitment.',
  },
];

export default function WarrantyPage() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      {/* Compact Header */}
      <header className="mb-7 sm:mb-9">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider mb-2.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Policy &amp; Support
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
          Warranty &amp; Support
        </h1>
        <p className="text-xs sm:text-sm text-[#6c7b6c] mt-1.5 font-mono">
          {APP_NAME} · Updated {APP_YEAR}
        </p>
      </header>

      {/* Warranty Policy */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-lg sm:text-xl font-bold text-[#151e16] mb-3.5">Warranty Policy</h2>
        <div className="space-y-2.5 sm:space-y-3">
          {WARRANTY_POINTS.map((point, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-white border border-[#dce5d9] shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-[#006d34] mt-0.5 shrink-0" />
              <p className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed">{point}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-[#fef3c7] border border-[#f59e0b]/30">
          <AlertTriangle className="w-4 h-4 text-[#d97706] mt-0.5 shrink-0" />
          <p className="text-xs sm:text-sm text-[#92400e] leading-relaxed">
            <strong>Important:</strong> Always use the recommended charger and voltage for your
            specific battery. Using an incompatible charger can cause damage not covered under
            warranty.
          </p>
        </div>
      </section>

      {/* Support */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-lg sm:text-xl font-bold text-[#151e16] mb-1.5">Customer Support</h2>
        <p className="text-xs sm:text-sm text-[#6c7b6c] mb-4">
          Contact DEV Lithium Battery directly on WhatsApp or phone for the fastest support.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-5">
          {SUPPORT_ITEMS.map(({ title, desc }) => (
            <div key={title} className="p-4 rounded-xl bg-white border border-[#dce5d9] shadow-sm">
              <h3 className="font-semibold text-[#151e16] text-sm mb-1">{title}</h3>
              <p className="text-xs text-[#6c7b6c] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile-friendly Contact CTAs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={getWhatsAppLink('Hello DEV Lithium Battery, I have a warranty or support query.')}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1fb359] active:scale-[0.98] transition-all shadow-sm"
          >
            <WhatsAppIcon />
            WhatsApp Support
          </a>
          <a
            href={`tel:${WHATSAPP_CONFIG.number.replace(/\s+/g, '')}`}
            className="min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#dce5d9] bg-white text-[#151e16] font-semibold text-sm hover:bg-[#f3fcef] active:scale-[0.98] transition-all shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#006d34]" />
            {WHATSAPP_CONFIG.number}
          </a>
        </div>
      </section>

      {/* Footer Note */}
      <section className="pt-5 border-t border-[#dce5d9]">
        <p className="text-xs text-[#6c7b6c] leading-relaxed">
          DEV Lithium Battery reserves the right to update this warranty policy at any time. For any
          warranty or support queries, reach us directly via WhatsApp or phone. Go to{' '}
          <Link to={ROUTES.PRODUCTS} className="text-[#006d34] font-medium hover:underline">
            Products
          </Link>{' '}
          or{' '}
          <Link to={ROUTES.CONTACT} className="text-[#006d34] font-medium hover:underline">
            Contact Us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
