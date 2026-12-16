import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Leaf, Shield, Headphones, Plus, Minus, AlertTriangle, Users, BatteryCharging } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { ROUTES } from '../constants';
import { getWhatsAppLink } from '../utils';

// ─── Manufacturing Process (spec §11) ────────────────────────────────────────
const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Requirement Analysis',
    desc: 'Understand voltage, capacity, load, runtime, and application requirements.',
  },
  {
    num: '02',
    title: 'Cell Configuration',
    desc: 'Select an appropriate LiFePO₄ cell configuration based on requirements.',
  },
  {
    num: '03',
    title: 'Battery Pack Assembly',
    desc: 'Arrange cells, connections, insulation, wiring, and enclosure.',
  },
  {
    num: '04',
    title: 'BMS Integration',
    desc: 'Install a suitable Battery Management System for protection and monitoring.',
  },
  {
    num: '05',
    title: 'Testing',
    desc: 'Check voltage, charging, output, connections, and basic operational performance.',
  },
  {
    num: '06',
    title: 'Final Assembly',
    desc: 'Finish insulation, enclosure, connectors, and packaging.',
  },
  {
    num: '07',
    title: 'Delivery & Support',
    desc: 'Provide battery with usage guidance and customer support.',
  },
];

// ─── Battery Safety (spec §10) ────────────────────────────────────────────────
const SAFETY_TIPS = [
  'Use only the charger recommended for your specific battery configuration and voltage.',
  'Avoid short circuits — keep terminals protected and covered when not in use.',
  'Avoid physical damage, impact, or puncturing the battery pack.',
  'Do not expose the battery to excessive heat, direct flame, or fire.',
  'Do not modify the battery pack without proper technical knowledge.',
  'Stop using the battery if abnormal heating, swelling, unusual smell, or damage occurs.',
  'Keep the battery away from water and moisture.',
  'Contact DEV Lithium Battery for support if you are uncertain about any issue.',
];

// ─── Why Choose DEV (spec §9) ──────────────────────────────────────────────────
const FEATURES = [
  {
    icon: CheckCircle2,
    title: 'LiFePO₄ Technology',
    desc: 'Designed for long cycle life, thermal stability, and dependable performance in real operating conditions.',
  },
  {
    icon: Shield,
    title: 'Smart BMS Protection',
    desc: 'Battery packs include suitable Battery Management Systems for overcharge, over-discharge, and short-circuit protection.',
  },
  {
    icon: Leaf,
    title: 'Quality Checked',
    desc: 'Battery packs are checked for voltage, charging, output, connections, and basic operational performance before dispatch.',
  },
  {
    icon: Headphones,
    title: 'Direct Support',
    desc: 'Customers can directly discuss battery requirements, compatibility, and usage with us.',
  },
];

// ─── Applications (spec §13) ───────────────────────────────────────────────────
const APPLICATIONS = [
  {
    title: 'Bike Battery',
    icon: '⚡',
    desc: 'Battery packs for self start bike & heavy vehicles.',
    items: ['Self Start Bike Battery', 'Heavy Vehicles Battery'],
    category: 'ebike',
  },
  {
    title: 'Agriculture',
    icon: '🌾',
    desc: 'LiFePO₄ battery packs for sprayer pumps and portable farming applications.',
    items: ['Sprayer Pump Batteries'],
    category: 'sprayer',
  },
  {
    title: 'Solar & Backup',
    icon: '☀️',
    desc: 'Reliable battery storage for small solar systems, UPS, inverters.',
    items: ['Solar Battery Packs', 'UPS / Inverter Backup'],
    category: 'solar',
  },
  {
    title: 'Backup Power',
    icon: '🏠',
    desc: 'High-capacity battery solutions for home UPS, inverter systems.',
    items: ['Home UPS Systems', 'Inverter Batteries'],
    category: 'inverter',
  }
];

// ─── Trust indicators (spec §3) ────────────────────────────────────────────────
const TRUST_ITEMS = [
  'LiFePO₄ Technology',
  'Smart BMS Protection',
  'Quality Checked',
  'Custom Battery Solutions',
  'Made in India',
  'Direct Customer Support',
];

// ─── FAQ (spec §14) ────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'What is LiFePO₄?',
    a: 'LiFePO₄ (Lithium Iron Phosphate) is a lithium battery chemistry commonly used in applications requiring good cycle life, thermal stability, and reliable performance. It is safer and longer-lasting than many other lithium chemistries.',
  },
  {
    q: 'Can you build custom lithium batteries?',
    a: 'Yes. Battery packs can be designed according to required voltage, capacity, application, load, and other technical specifications. Use the Custom Battery page to share your requirements.',
  },
  {
    q: 'Which charger should I use?',
    a: 'Use a charger designed for the exact battery configuration and charging voltage recommended for that specific battery. Using an incorrect charger can damage the battery or BMS.',
  },
  {
    q: 'Can I replace my old lead-acid battery with LiFePO₄?',
    a: 'Sometimes, but compatibility depends on voltage, charger, load, BMS, equipment, and application. Customers should confirm compatibility before replacing their battery.',
  },
  {
    q: 'Do you provide batteries for sprayer pumps?',
    a: 'Yes. Agricultural sprayer pump battery solutions are available based on the customer\'s pump voltage and capacity requirements.',
  },
  {
    q: 'Can dealers or retailers order in bulk?',
    a: 'Yes. Bulk and dealer enquiries are welcome. Please use the Partner / Wholesale page or contact us directly via WhatsApp to discuss pricing and availability.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#dce5d9] rounded-xl overflow-hidden bg-white">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full min-h-[48px] flex items-center justify-between px-4 sm:px-5 py-3.5 text-left bg-white hover:bg-[#f3fcef] transition-colors"
      >
        <span className="font-medium text-[#151e16] text-sm pr-4">{q}</span>
        {open ? (
          <Minus className="w-4 h-4 text-[#006d34] shrink-0" />
        ) : (
          <Plus className="w-4 h-4 text-[#006d34] shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 sm:px-5 pb-4 pt-2 bg-white border-t border-[#dce5d9]">
          <p className="text-sm text-[#6c7b6c] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] text-[#006d34] text-[11px] sm:text-xs font-mono font-medium tracking-wider mb-4 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d26a] animate-pulse" />
              LIFEPO₄ SPECIALISTS · SURAT, GUJARAT
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-[#151e16] leading-tight tracking-tight mb-4 sm:mb-6">
              Reliable LiFePO₄{' '}
              <span className="text-[#006d34]">Battery Solutions</span>
            </h1>

            <p className="text-base sm:text-lg text-[#3c4a3d] leading-relaxed mb-6 sm:mb-8">
              Professional LiFePO₄ battery packs for agriculture, solar, backup power, and
              custom applications. Built for real Indian operating conditions.
            </p>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
              <Link to={ROUTES.PRODUCTS} className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto justify-center" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Explore Batteries
                </Button>
              </Link>
              <a
                href={getWhatsAppLink('Hello DEV Lithium Battery, I am interested in your battery products.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#25D366] text-sm font-medium text-[#20ba56] hover:bg-[#25D366]/5 transition-colors"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Decorative accent */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#f3fcef] to-transparent pointer-events-none hidden lg:block" />
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center w-64 h-64 rounded-full border-2 border-[#00d26a]/30 bg-[#f3fcef]/60 overflow-hidden">
          {!heroImgFailed ? (
            <img
              src="/battery.jpg"
              alt="DEV Lithium Battery"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#006d34]">
              <BatteryCharging className="w-16 h-16 mb-2" />
              <span className="text-xs font-mono font-semibold tracking-wider uppercase">
                LiFePO₄ Packs
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ── Trust Indicators (spec §3) ────────────────────────────────────────── */}
      <section className="bg-[#006d34] py-3.5 sm:py-6 border-y border-[#00d26a]/20 shadow-inner overflow-hidden flex relative">
        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 30s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}
        </style>
        
        {/* The track spans wider than the screen and rotates infinitely */}
        <div className="flex w-max animate-marquee gap-3 sm:gap-5 md:gap-8 px-4">
          {/* We duplicate the TRUST_ITEMS array multiple times to ensure a seamless loop even on ultra-wide screens */}
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, index) => (
            <div 
              key={`${item}-${index}`} 
              className="flex items-center gap-2.5 text-xs sm:text-sm md:text-base font-semibold text-[#ecfdf5] whitespace-nowrap py-2 px-4 rounded-full bg-white/5 border border-white/10 shadow-sm backdrop-blur-sm transition-all duration-300 cursor-default"
            >
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00d26a] shrink-0 drop-shadow-sm" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Choose DEV (spec §9) ──────────────────────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2 sm:mb-3">
              Why Choose DEV Lithium Battery
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Built for Dependable Performance</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <Card key={title}>
                <CardBody className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#e7f1e4] mb-4">
                    <Icon className="w-6 h-6 text-[#006d34]" />
                  </div>
                  <h3 className="font-semibold text-[#151e16] mb-2">{title}</h3>
                  <p className="text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Applications (spec §13) ───────────────────────────────────────────── */}
      <section className="bg-white py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2 sm:mb-3">
              Applications
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Where Our Batteries Work</h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#6c7b6c] max-w-xl mx-auto">
              LiFePO₄ battery solutions for agriculture, solar, backup power, and custom requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {APPLICATIONS.map(({ title, icon, desc, items, category }) => (
              <Link
                to={`${ROUTES.PRODUCTS}?category=${category}`}
                key={title}
                className="group block h-full"
              >
                <Card hover className="h-full">
                  <CardBody className="pt-6">
                    <span className="text-3xl mb-4 block">{icon}</span>
                    <h3 className="font-semibold text-[#151e16] mb-2 group-hover:text-[#006d34] transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-[#6c7b6c] leading-relaxed mb-4">{desc}</p>
                    <ul className="space-y-1 mb-4">
                      {items.map((item) => (
                        <li key={item} className="flex items-center gap-1.5 text-xs text-[#3c4a3d]">
                          <span className="w-1 h-1 rounded-full bg-[#006d34] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#006d34]">
                      View Products <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Custom Battery CTA ────────────────────────────────────────────────── */}
      <section className="bg-[#006d34] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
            Need a Custom Battery?
          </h2>
          <p className="text-sm sm:text-base text-[#a7f3d0] mb-6 sm:mb-8 max-w-md mx-auto">
            Share your voltage, capacity, and application requirements. We will design a battery pack for your specific needs.
          </p>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 justify-center">
            <Link to={ROUTES.CUSTOM_BUILD} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto justify-center bg-[#00d26a] text-[#00210b] hover:bg-[#00b85e] focus:ring-[#00d26a]"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Request Custom Battery
              </Button>
            </Link>
            <a
              href={getWhatsAppLink('Hello DEV Lithium Battery, I need a custom battery pack. I would like to discuss the required voltage, capacity, and application.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              <WhatsAppIcon />
              Discuss on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Manufacturing Process (spec §11) ─────────────────────────────────── */}
      <section className="bg-white py-10 sm:py-14 lg:py-20 border-t border-b border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          
          {/* Header Block */}
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block px-3 py-1 rounded bg-[#e6f7ec] text-[#006d34] text-xs font-mono font-bold tracking-widest uppercase mb-3 border border-[#006d34]/10">
              How We Build
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Our Quality Process</h2>
            <p className="mt-2 sm:mt-3 text-sm text-[#6c7b6c] max-w-xl mx-auto leading-relaxed">
              Every battery pack goes through a structured process from requirement validation to final delivery.
            </p>
          </div>

          {/* Grid 1 (Steps 1-4) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {PROCESS_STEPS.slice(0, 4).map((step) => (
              <div 
                key={step.num} 
                className="flex flex-col p-4 sm:p-5 rounded-xl bg-[#f3fcef] border border-[#dce5d9] hover:border-[#006d34] hover:bg-white transition-all duration-200 hover:shadow-sm cursor-default"
              >
                <div>
                  {/* Distinct Solid Number Block */}
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#006d34] text-white text-sm font-bold font-mono mb-3">
                    {step.num}
                  </span>
                  <h3 className="font-semibold text-[#151e16] mb-1.5 text-sm tracking-wider">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Grid 2 (Steps 5-7) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 mt-3.5 sm:mt-5">
            {PROCESS_STEPS.slice(4).map((step) => (
              <div 
                key={step.num} 
                className="flex flex-col p-4 sm:p-5 rounded-xl bg-[#f3fcef] border border-[#dce5d9] hover:border-[#006d34] hover:bg-white transition-all duration-200 hover:shadow-sm cursor-default"
              >
                <div>
                  {/* Distinct Solid Number Block */}
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#006d34] text-white text-sm font-bold font-mono mb-3">
                    {step.num}
                  </span>
                  <h3 className="font-semibold text-[#151e16] mb-1.5 text-sm tracking-wider">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Battery Safety (spec §10) ─────────────────────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20 border-t border-b border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            
            {/* Left Column (Text Block) */}
            <div>
              <span className="inline-block px-3 py-1 rounded bg-white text-[#006d34] text-xs font-mono font-bold tracking-widest uppercase mb-3 border border-[#dce5d9]">
                Safety Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16] mb-3 sm:mb-4">Battery Safety Guidelines</h2>
              <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed">
                LiFePO₄ batteries are stable and reliable when used correctly. Please follow these
                basic safety practices to ensure maximum safety.
              </p>
            </div>

            {/* Right Column (List Items) */}
            <ul className="space-y-3">
              {SAFETY_TIPS.map((tip, i) => (
                <li 
                  key={i} 
                  className="flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 bg-white rounded-xl border border-[#dce5d9] hover:border-[#d97706] transition-all duration-200 cursor-default"
                >
                  {/* Solid Colored Warning Badge */}
                  <div className="flex items-center justify-center p-2 rounded-lg bg-[#fef3c7] text-[#d97706] shrink-0 border border-[#f59e0b]/20">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed mt-0.5">
                    {tip}
                  </p>
                </li>
              ))}
            </ul>

          </div>
        </div>
      </section>

      {/* ── Dealer / Bulk Order callout (spec §15) ────────────────────────────── */}
      <section className="bg-[#151e16] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-[#00d26a]" />
                <span className="text-xs font-mono font-medium tracking-widest text-[#00d26a] uppercase">
                  Dealers &amp; Distributors
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3">
                Dealer &amp; Bulk Order Enquiries
              </h2>
              <p className="text-sm sm:text-base text-[#bbcbba] max-w-lg">
                Looking for LiFePO₄ batteries for your shop, dealership, agricultural business, or
                distribution network? Contact DEV Lithium Battery for bulk order and product
                enquiries.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 shrink-0">
              <Link to={ROUTES.PARTNER} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto justify-center bg-[#00d26a] text-[#00210b] hover:bg-[#00b85e] focus:ring-[#00d26a] whitespace-nowrap"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Bulk Order Enquiry
                </Button>
              </Link>
              <a
                href={getWhatsAppLink('Hello DEV Lithium Battery, I am interested in bulk or dealer orders.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white font-medium text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon />
                WhatsApp for Bulk Orders
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ (spec §14) ────────────────────────────────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2 sm:mb-3">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Common Questions</h2>
            </div>
            <div className="space-y-2.5 sm:space-y-3">
              {FAQS.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
            <p className="text-center text-sm text-[#6c7b6c] mt-7 sm:mt-8">
              Have a different question?{' '}
              <a
                href={getWhatsAppLink('Hello DEV Lithium Battery, I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006d34] font-medium hover:underline"
              >
                Ask us on WhatsApp
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
