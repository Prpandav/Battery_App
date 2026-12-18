import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  Leaf,
  Minus,
  Plus,
  Shield,
  Sun,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { ROUTES } from '../constants';
import { getWhatsAppLink } from '../utils';

// ─── Interactive Hero Showcase Modes ─────────────────────────────────────────
const HERO_MODES = [
  {
    id: 'bike',
    tab: 'Bike Start',
    badge: '2W SELF-START',
    title: 'Motorcycle Self-Start Packs',
    subtitle: 'Instant engine cranking in hot or cold weather with a compact, lightweight pack.',
    points: ['12.8V LiFePO₄ Power', 'Direct Battery Box Fit', 'Smart BMS Protection'],
    bars: 5,
    ctaLabel: 'See Bike Batteries',
    ctaTo: `${ROUTES.PRODUCTS}?category=ebike`,
  },
  {
    id: 'sprayer',
    tab: 'Agri Sprayer',
    badge: 'FARM EQUIPMENT',
    title: 'Agricultural Sprayer Packs',
    subtitle: 'Steady pump pressure for long spraying hours without heavy lead-acid weight.',
    points: ['Lightweight on Back', '2,000+ Charge Cycles', 'Zero Water Refills'],
    bars: 4,
    ctaLabel: 'See Sprayer Packs',
    ctaTo: `${ROUTES.PRODUCTS}?category=sprayer`,
  },
  {
    id: 'solar',
    tab: 'Solar & UPS',
    badge: 'BACKUP POWER',
    title: 'Solar & Home Inverter Packs',
    subtitle: 'Fast charging and deep-cycle reliability for daily solar storage and power cuts.',
    points: ['Fast Solar Charging', 'Safe Indoors (No Fumes)', 'Long Service Life'],
    bars: 5,
    ctaLabel: 'See Solar & UPS',
    ctaTo: `${ROUTES.PRODUCTS}?category=solar`,
  },
  {
    id: 'custom',
    tab: 'Custom Pack',
    badge: 'MADE TO ORDER',
    title: 'Custom Size & Voltage Builds',
    subtitle: 'Tell us your exact voltage, Ah capacity, and box size — we build and test it in Surat.',
    points: ['Custom Box Dimensions', 'Matched BMS Rating', 'Bulk & Sample Orders'],
    bars: 4,
    ctaLabel: 'Open Custom Builder',
    ctaTo: ROUTES.CUSTOM_BUILD,
  },
];

// ─── Why Choose DEV ───────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: CheckCircle2,
    title: '2,000+ Charge Cycles',
    desc: 'Built with Grade-A LiFePO₄ cells that last years longer than normal lead-acid batteries.',
  },
  {
    icon: Shield,
    title: 'Smart BMS Safety',
    desc: 'Built-in protection cuts power safely during overcharging, short-circuits, or high heat.',
  },
  {
    icon: Leaf,
    title: '100% Tested in Surat',
    desc: 'Every pack passes voltage, charging, wiring, and load testing before we pack and ship.',
  },
  {
    icon: Headphones,
    title: 'Direct Team Support',
    desc: 'Talk directly with our technical team on WhatsApp or phone for sizing and fitment help.',
  },
];

// ─── Lead-Acid vs LiFePO4 Simple Comparison ───────────────────────────────────
const COMPARISON_ROWS = [
  { feature: 'Battery Life', lifepo4: '2,000+ Cycles', leadAcid: '~300–500 Cycles' },
  { feature: 'Weight', lifepo4: 'Up to 60–70% Lighter', leadAcid: 'Heavy & Bulky' },
  { feature: 'Maintenance', lifepo4: 'Sealed (No Water Fill)', leadAcid: 'Needs Regular Checks' },
  { feature: 'Safety Control', lifepo4: 'Built-In Smart BMS', leadAcid: 'No Electronics Safety' },
  { feature: 'Charging', lifepo4: 'Fast & Steady Charge', leadAcid: 'Slow Charging' },
];

// ─── Applications Grid ────────────────────────────────────────────────────────
const APPLICATIONS = [
  {
    title: 'Bike Battery',
    Icon: Zap,
    desc: 'Self-start LiFePO₄ batteries built for bikes and compact vehicle compartments.',
    items: ['Self-Start Bike Packs', 'Compact Case Fits'],
    category: 'ebike',
  },
  {
    title: 'Agriculture',
    Icon: Leaf,
    desc: 'Light and long-lasting battery packs for farm sprayer pumps and portable tools.',
    items: ['Sprayer Pump Packs', 'All-Day Field Work'],
    category: 'sprayer',
  },
  {
    title: 'Solar Storage',
    Icon: Sun,
    desc: 'Dependable lithium storage that charges fast from solar panels and runs cleanly.',
    items: ['Small Solar Packs', 'Off-Grid Lighting'],
    category: 'solar',
  },
  {
    title: 'Backup Power',
    Icon: BatteryCharging,
    desc: 'Safe, maintenance-free lithium packs for home UPS and inverter systems.',
    items: ['Home UPS Systems', 'Inverter Backup'],
    category: 'inverter',
  },
];

// ─── Manufacturing Process ────────────────────────────────────────────────────
const PROCESS_STEPS = [
  { num: '01', title: 'Check Needs', desc: 'Confirm required voltage, Ah capacity, load, and box size.' },
  { num: '02', title: 'Select Cells', desc: 'Match Grade-A LiFePO₄ cells for safe, balanced output.' },
  { num: '03', title: 'Pack Assembly', desc: 'Spot weld, insulate, wire, and fit into the battery case.' },
  { num: '04', title: 'Add Smart BMS', desc: 'Install the right BMS board for overcharge & short-circuit safety.' },
  { num: '05', title: 'Full Testing', desc: 'Verify voltage, charging cutoff, and real load performance.' },
  { num: '06', title: 'Safe Packing', desc: 'Finish sealing, labeling, connectors, and protective packaging.' },
  { num: '07', title: 'Delivery & Help', desc: 'Ship with clear usage guidance and direct WhatsApp support.' },
];

// ─── Battery Safety Tips ──────────────────────────────────────────────────────
const SAFETY_TIPS = [
  'Always use a LiFePO₄ charger matched to your battery voltage.',
  'Keep battery terminals covered and never short-circuit + and -.',
  'Avoid dropping, crushing, or puncturing the battery case.',
  'Keep the battery away from open flames, sparks, or high heat.',
  'Never open or modify the sealed battery pack or BMS wiring.',
  'Stop using the battery if you notice swelling, heat, or damage.',
  'Store in a cool, dry place away from standing water and rain.',
  'Message our Surat support team on WhatsApp if you have any doubt.',
];

// ─── Trust Marquee Items ──────────────────────────────────────────────────────
const TRUST_ITEMS = [
  'Grade-A LiFePO₄ Cells',
  'Smart BMS Protection',
  '2,000+ Charge Cycles',
  'Tested Before Dispatch',
  'Custom Battery Packs',
  'Made in Surat, India',
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'What is a LiFePO₄ battery?',
    a: 'LiFePO₄ (Lithium Iron Phosphate) is a safe, long-life lithium battery type. Compared to old lead-acid or regular lithium batteries, it handles heat better and lasts for 2,000+ charge cycles.',
  },
  {
    q: 'Can you make custom battery sizes?',
    a: 'Yes. We can build LiFePO₄ packs in your required voltage, Ah capacity, and box size. Visit our Custom Battery Builder page to share what you need.',
  },
  {
    q: 'Which charger should I use?',
    a: 'Use only a LiFePO₄-compatible charger matched to your battery voltage (for example, 14.4V–14.6V max for a 12.8V pack). Using the wrong charger can trip or damage the BMS.',
  },
  {
    q: 'Can I replace my old lead-acid battery with LiFePO₄?',
    a: 'In most bikes, sprayers, and inverters, yes — as long as the voltage, charger, and load current match. Ask our team on WhatsApp and we will confirm the right fit for you.',
  },
  {
    q: 'Do you sell batteries for farm sprayer pumps?',
    a: 'Yes. Our lightweight 12.8V LiFePO₄ sprayer batteries are built specifically for agricultural sprayer pumps so farmers can spray longer with less weight.',
  },
  {
    q: 'Can shop owners and dealers order in bulk?',
    a: 'Yes! We supply shop owners, mechanics, and distributors across India with wholesale factory rates. Apply on our Partner page or chat with us on WhatsApp.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#dce5d9] rounded-xl overflow-hidden bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full min-h-[48px] flex items-center justify-between px-4 sm:px-5 py-3.5 text-left bg-white hover:bg-[#f3fcef] transition-colors"
      >
        <span className="font-semibold text-[#151e16] text-sm pr-4">{q}</span>
        {open ? (
          <Minus className="w-4 h-4 text-[#006d34] shrink-0" />
        ) : (
          <Plus className="w-4 h-4 text-[#006d34] shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 sm:px-5 pb-4 pt-2 bg-white border-t border-[#eef5ec]">
          <p className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [activeModeId, setActiveModeId] = useState<string>(HERO_MODES[0].id);
  const [showAllSafety, setShowAllSafety] = useState(false);

  const activeMode = HERO_MODES.find((m) => m.id === activeModeId) ?? HERO_MODES[0];
  const visibleSafetyTips = showAllSafety ? SAFETY_TIPS : SAFETY_TIPS.slice(0, 4);

  return (
    <>
      {/* ── 1. Interactive Split Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left: Clear Brand Pitch & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-[#00d26a] animate-pulse" />
                LIFEPO₄ BATTERY MANUFACTURER · SURAT, GUJARAT
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#151e16] leading-[1.15] tracking-tight mb-4">
                Safe, Long-Life{' '}
                <span className="text-[#006d34]">LiFePO₄ Batteries</span>
              </h1>

              <p className="text-sm sm:text-lg text-[#3c4a3d] leading-relaxed mb-6 max-w-xl">
                Reliable lithium battery packs for self-start bikes, farm sprayers, solar storage,
                and home backup. Built and tested in Surat for everyday Indian use.
              </p>

              {/* Full-width stacked on phone, inline on tablet/desktop */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 mb-6">
                <Link
                  to={ROUTES.PRODUCTS}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#006d34] text-white text-base font-medium hover:bg-[#005a2b] active:scale-[0.98] shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#006d34] focus:ring-offset-2"
                >
                  Explore All Batteries
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href={getWhatsAppLink('Hello DEV Lithium Battery, I would like to know more about your battery range.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#25D366] bg-white text-sm font-semibold text-[#006d34] hover:bg-[#f3fcef] active:scale-[0.98] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  WhatsApp Us
                </a>
              </div>

              {/* 3 Quick Stat Chips */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-lg">
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">2,000+</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Charge Cycles</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">Smart BMS</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Safety Inside</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">100% QC</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Surat Built</p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Hardware Use-Case Switcher (Visible on Mobile + Desktop!) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#151e16] text-white p-4 sm:p-6 border border-[#2a382c] shadow-lg relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#00d26a]/15 blur-2xl"
                />

                {/* Header Row */}
                <div className="relative flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold">
                    <BatteryCharging className="w-4 h-4" />
                    Battery Showcase
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#e7f1e4]">
                    {activeMode.badge}
                  </span>
                </div>

                {/* Interactive Use-Case Switcher Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-2 mb-3.5 border-b border-white/10">
                  {HERO_MODES.map((mode) => {
                    const active = mode.id === activeMode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setActiveModeId(mode.id)}
                        className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-95 ${
                          active
                            ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                            : 'bg-white/10 text-[#e7f1e4] hover:bg-white/15'
                        }`}
                      >
                        {mode.tab}
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Hardware Preview Body */}
                <div key={activeMode.id} className="animate-fade-slide-up space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                        {activeMode.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#bbcbba] mt-1 leading-relaxed">
                        {activeMode.subtitle}
                      </p>
                    </div>

                    {/* Visual Animated Battery Cell Block */}
                    <div className="hidden sm:flex items-center shrink-0 pt-1" aria-hidden="true">
                      <div className="flex items-center gap-1 p-1.5 rounded-lg border-2 border-[#00d26a]/60 bg-[#0d140e]">
                        {[1, 2, 3, 4, 5].map((bar) => (
                          <span
                            key={bar}
                            className={`w-2.5 h-6 rounded-sm transition-all duration-300 ${
                              bar <= activeMode.bars
                                ? 'bg-[#00d26a] shadow-[0_0_8px_rgba(0,210,106,0.5)]'
                                : 'bg-white/10'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="w-1.5 h-3.5 rounded-r bg-[#00d26a]/60" />
                    </div>
                  </div>

                  {/* 3 Clean Key Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeMode.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-[#eaf3e7] font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00d26a] shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <Link
                      to={activeMode.ctaTo}
                      className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all"
                    >
                      {activeMode.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="text-[11px] font-mono text-[#bbcbba] text-center sm:text-right">
                      Grade-A LiFePO₄ • Direct Support
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Trust Marquee Strip ────────────────────────────────────────────── */}
      <section className="bg-[#006d34] py-3.5 sm:py-5 border-y border-[#00d26a]/20 shadow-inner overflow-hidden flex relative">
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
        <div className="flex w-max animate-marquee gap-3 sm:gap-6 px-4">
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#ecfdf5] whitespace-nowrap py-1.5 px-3.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm cursor-default"
            >
              <CheckCircle2 className="w-4 h-4 text-[#00d26a] shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Why Choose DEV Lithium ─────────────────────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-7 sm:mb-10">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
              Why DEV Lithium
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
              Built for Everyday Reliability
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="hover:-translate-y-0.5 transition-all duration-200">
                <CardBody className="p-4 sm:p-5">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] mb-3.5">
                    <Icon className="w-5 h-5 text-[#006d34]" />
                  </div>
                  <h3 className="font-bold text-[#151e16] text-sm sm:text-base mb-1.5">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Simple LiFePO4 vs Lead-Acid Comparison ─────────────────────────── */}
      <section className="bg-white py-10 sm:py-14 lg:py-20 border-y border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-semibold tracking-wider uppercase mb-2.5">
                Why Upgrade to Lithium?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16] mb-3">
                LiFePO₄ vs Old Lead-Acid
              </h2>
              <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed mb-5">
                Old acid batteries lose power quickly, feel heavy, and need water refills. Our
                LiFePO₄ batteries are sealed, lighter, and built to last years longer.
              </p>
              <Link
                to={ROUTES.PRODUCTS}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006d34] hover:underline"
              >
                Compare Our Battery Models
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 bg-[#f9fdf7] rounded-2xl border border-[#dce5d9] overflow-hidden shadow-sm">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-[#151e16] text-white text-[11px] sm:text-xs font-mono uppercase tracking-wider px-3.5 sm:px-5 py-3">
                <span>Feature</span>
                <span className="text-[#00d26a] font-bold">DEV LiFePO₄</span>
                <span className="text-[#bbcbba]">Old Lead-Acid</span>
              </div>
              <div className="divide-y divide-[#dce5d9]">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-3 items-center gap-2 px-3.5 sm:px-5 py-3 text-xs sm:text-sm bg-white"
                  >
                    <span className="font-semibold text-[#151e16]">{row.feature}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#006d34]">
                      <Check className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
                      {row.lifepo4}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#6c7b6c]">
                      <X className="w-3.5 h-3.5 text-[#ba1a1a]/70 shrink-0 hidden sm:inline" />
                      {row.leadAcid}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Applications Grid (Crisp Vector Icons) ─────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-7 sm:mb-10">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
              Applications
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
              Where Our Batteries Work
            </h2>
            <p className="mt-2 text-sm text-[#6c7b6c] max-w-xl mx-auto">
              Tap any category below to view matching battery models in our catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {APPLICATIONS.map(({ title, Icon, desc, items, category }) => (
              <Link
                to={`${ROUTES.PRODUCTS}?category=${category}`}
                key={title}
                className="group block h-full"
              >
                <Card hover className="h-full">
                  <CardBody className="p-4 sm:p-5 flex flex-col h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#e7f1e4] border border-[#dce5d9] flex items-center justify-center mb-3.5 group-hover:bg-[#006d34] group-hover:text-white text-[#006d34] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#151e16] text-base mb-1.5 group-hover:text-[#006d34] transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed mb-3.5">
                      {desc}
                    </p>
                    <ul className="space-y-1 mb-4 mt-auto">
                      {items.map((item) => (
                        <li key={item} className="flex items-center gap-1.5 text-xs text-[#3c4a3d]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#006d34] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006d34]">
                      View Category
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Quality Process (Swipeable Rail on Mobile, Clean Grid on Desktop) ─ */}
      <section className="bg-white py-10 sm:py-14 lg:py-20 border-t border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-9">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#e6f7ec] text-[#006d34] text-[11px] font-mono font-bold tracking-wider uppercase mb-2">
                7-Step Quality Check
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
                How We Build Every Pack
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6c7b6c] sm:hidden">
              Swipe left to see all 7 steps →
            </p>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 overflow-x-auto scrollbar-hide pb-2 sm:pb-0">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="w-[240px] sm:w-auto shrink-0 flex flex-col p-4 rounded-xl bg-[#f9fdf7] border border-[#dce5d9] hover:border-[#006d34] hover:bg-white transition-all duration-200 shadow-sm"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#006d34] text-white text-xs font-bold font-mono mb-3">
                  {step.num}
                </span>
                <h3 className="font-bold text-[#151e16] text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-[#6c7b6c] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Compact Safety Guide (Expandable on Mobile) ────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 border-y border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#006d34] text-[11px] font-mono font-bold tracking-wider uppercase mb-2 border border-[#dce5d9]">
                Safety Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
                Simple Battery Care Rules
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6c7b6c] max-w-md">
              Follow these easy safety rules for longer life and trouble-free charging.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visibleSafetyTips.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-[#dce5d9] shadow-sm"
              >
                <div className="flex items-center justify-center p-1.5 rounded-lg bg-[#fef3c7] text-[#d97706] shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed">{tip}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 text-center sm:text-left">
            <button
              type="button"
              onClick={() => setShowAllSafety(!showAllSafety)}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs sm:text-sm font-semibold text-[#006d34] hover:border-[#006d34] active:scale-[0.98] transition-all shadow-sm"
            >
              {showAllSafety ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  View All 8 Safety Rules <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ── 8. Dual Conversion Path: Custom Build + Dealer Orders ─────────────── */}
      <section className="bg-white py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Custom Battery Pack Card */}
            <div className="rounded-2xl bg-[#006d34] text-white p-5 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold mb-2">
                  <Wrench className="w-4 h-4" />
                  Custom Sizing
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-2">
                  Need a Custom Battery Pack?
                </h2>
                <p className="text-xs sm:text-sm text-[#d1fae5] leading-relaxed mb-5">
                  Tell us your required voltage, Ah capacity, and box size. Our Surat team will design
                  and build a pack made just for your setup.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  to={ROUTES.CUSTOM_BUILD}
                  className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all shadow-sm"
                >
                  Build Custom Battery
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppLink('Hello DEV Lithium Battery, I need a custom battery pack.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/35 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon />
                  WhatsApp Specs
                </a>
              </div>
            </div>

            {/* Dealer & Wholesale Card */}
            <div className="rounded-2xl bg-[#151e16] text-white p-5 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold mb-2">
                  <Users className="w-4 h-4" />
                  Dealers &amp; Bulk Buyers
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-2">
                  Dealer &amp; Wholesale Orders
                </h2>
                <p className="text-xs sm:text-sm text-[#bbcbba] leading-relaxed mb-5">
                  Run a bike shop, agri store, or battery business? Partner with us for factory
                  wholesale prices, GST billing, and priority stock dispatch.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  to={ROUTES.PARTNER}
                  className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all shadow-sm"
                >
                  Become a Partner
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppLink('Hello DEV Lithium Battery, I am interested in bulk or dealer orders.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/25 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon />
                  Wholesale WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Common Questions (FAQ) ─────────────────────────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 border-t border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-7 sm:mb-9">
              <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
                Common Questions
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQS.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>

            <p className="text-center text-xs sm:text-sm text-[#6c7b6c] mt-6">
              Still have a question?{' '}
              <a
                href={getWhatsAppLink('Hello DEV Lithium Battery, I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006d34] font-semibold hover:underline"
              >
                Ask us on WhatsApp →
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
