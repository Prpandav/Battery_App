import { Link } from 'react-router-dom';
import { CheckCircle2, Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { APP_NAME, APP_YEAR } from '../constants';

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
    desc: 'Guidance on selecting the correct charger for your specific battery voltage and configuration.',
  },
  {
    title: 'Battery Usage',
    desc: 'Advice on correct usage, storage, and care of your LiFePO₄ battery pack.',
  },
  {
    title: 'Warranty Claims',
    desc: 'Assistance with assessing and processing warranty claims for manufacturing defects.',
  },
  {
    title: 'Technical Questions',
    desc: 'Technical support for voltage, capacity, BMS behaviour, and compatibility questions.',
  },
];

export default function WarrantyPage() {
  return (
    <div className="max-w-[800px] mx-auto px-6 lg:px-12 py-14">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2">
          Policy
        </p>
        <h1 className="text-3xl font-bold text-[#151e16]">Warranty & Support</h1>
        <p className="text-sm text-[#6c7b6c] mt-3">
          {APP_NAME} · Last updated {APP_YEAR}
        </p>
      </div>

      {/* Warranty Policy */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-[#151e16] mb-4">Warranty Policy</h2>
        <div className="space-y-3">
          {WARRANTY_POINTS.map((point, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#f3fcef] border border-[#dce5d9]">
              <CheckCircle2 className="w-4 h-4 text-[#006d34] mt-0.5 shrink-0" />
              <p className="text-sm text-[#3c4a3d] leading-relaxed">{point}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-3 p-4 rounded-xl bg-[#fef3c7] border border-[#f59e0b]/30">
          <AlertTriangle className="w-4 h-4 text-[#d97706] mt-0.5 shrink-0" />
          <p className="text-sm text-[#92400e] leading-relaxed">
            <strong>Important:</strong> Always use the charger and voltage recommended for your
            specific battery at the time of purchase. Using an incompatible charger can cause
            damage that is not covered under warranty.
          </p>
        </div>
      </section>

      {/* Support */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-[#151e16] mb-2">Customer Support</h2>
        <p className="text-sm text-[#6c7b6c] mb-5">
          DEV Lithium Battery provides direct customer support for all battery-related questions.
          Contact us via WhatsApp or phone for the fastest response.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {SUPPORT_ITEMS.map(({ title, desc }) => (
            <div key={title} className="p-4 rounded-xl bg-white border border-[#dce5d9]">
              <h3 className="font-semibold text-[#151e16] text-sm mb-1">{title}</h3>
              <p className="text-xs text-[#6c7b6c] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Contact options */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://wa.me/917229059071?text=Hello%20DEV%20Lithium%20Battery%2C%20I%20have%20a%20warranty%20or%20support%20query."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] text-white font-medium text-sm hover:bg-[#1fb359] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Support
          </a>
          <a
            href="tel:+917229059071"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#dce5d9] bg-white text-[#151e16] font-medium text-sm hover:bg-[#f3fcef] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#006d34]" />
            +91 7229059071
          </a>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pt-6 border-t border-[#dce5d9]">
        <p className="text-xs text-[#6c7b6c] leading-relaxed">
          DEV Lithium Battery reserves the right to update this warranty policy at any time.
          For any warranty or support concerns, please contact us directly via WhatsApp or phone.
          Return to{' '}
          <Link to="/products" className="text-[#006d34] hover:underline">
            Products
          </Link>{' '}
          or{' '}
          <Link to="/contact" className="text-[#006d34] hover:underline">
            Contact Us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
