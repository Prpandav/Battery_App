import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  Check,
  CheckCircle2,
  Headphones,
  Leaf,
  Minus,
  Plus,
  Shield,
  ShieldCheck,
  Sun,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import {
  BATTERY_STANDARDS,
  CANONICAL_CATEGORIES,
  COMPANY_INFO,
  ROUTES,
} from '../constants';
import { getWhatsAppLink } from '../utils';

// ─── Category Icon Mapping ────────────────────────────────────────────────────
const CATEGORY_ICONS = {
  ebike: Zap,
  sprayer: Leaf,
  solar: Sun,
  inverter: BatteryCharging,
  custom: Wrench,
} as const;

// ─── Interactive Hero Showcase Modes ─────────────────────────────────────────
const HERO_MODES = [
  {
    id: 'ebike',
    tab: CANONICAL_CATEGORIES[0].label,
    badge: '2W SELF-START',
    title: `${CANONICAL_CATEGORIES[0].label} Packs`,
    subtitle: 'Instant engine cranking in hot or cold weather with a compact, lightweight pack.',
    points: [`12.8V ${BATTERY_STANDARDS.chemistry}`, 'Direct Battery Box Fit', 'Smart BMS Protection'],
    bars: 5,
    ctaLabel: `See ${CANONICAL_CATEGORIES[0].label}`,
    ctaTo: CANONICAL_CATEGORIES[0].route,
  },
  {
    id: 'sprayer',
    tab: CANONICAL_CATEGORIES[1].label,
    badge: 'FARM EQUIPMENT',
    title: `${CANONICAL_CATEGORIES[1].label} Packs`,
    subtitle: 'Steady pump pressure for long spraying hours without heavy lead-acid weight.',
    points: ['Lightweight on Back', BATTERY_STANDARDS.deepCycleLabel, 'Zero Water Refills'],
    bars: 4,
    ctaLabel: `See ${CANONICAL_CATEGORIES[1].label}`,
    ctaTo: CANONICAL_CATEGORIES[1].route,
  },
  {
    id: 'solar',
    tab: CANONICAL_CATEGORIES[2].label,
    badge: 'DEEP CYCLE',
    title: `${CANONICAL_CATEGORIES[2].label} & ${CANONICAL_CATEGORIES[3].label}`,
    subtitle: 'Fast charging and reliable backup for daily solar storage and power cuts.',
    points: ['Fast Solar Charging', 'Safe Indoors (No Fumes)', BATTERY_STANDARDS.deepCycleLabel],
    bars: 5,
    ctaLabel: `See ${CANONICAL_CATEGORIES[2].label}`,
    ctaTo: CANONICAL_CATEGORIES[2].route,
  },
  {
    id: 'custom',
    tab: CANONICAL_CATEGORIES[4].label,
    badge: 'MADE TO ORDER',
    title: CANONICAL_CATEGORIES[4].label,
    subtitle: `Share your voltage, Ah capacity, and box size — built and tested in ${COMPANY_INFO.city}.`,
    points: ['Custom Box Dimensions', 'Matched BMS Rating', 'Bulk & Sample Orders'],
    bars: 4,
    ctaLabel: 'Open Custom Builder',
    ctaTo: CANONICAL_CATEGORIES[4].route,
  },
];

// ─── Why Choose DEV (Home highlights — concise) ───────────────────────────────
const FEATURES = [
  {
    icon: CheckCircle2,
    title: `${BATTERY_STANDARDS.deepCycleRange} Deep Cycles`,
    desc: `Grade-A ${BATTERY_STANDARDS.chemistry} cells built to last years longer than old lead-acid batteries.`,
  },
  {
    icon: Shield,
    title: 'Smart BMS Safety',
    desc: 'Built-in protection cuts power safely during overcharging, short-circuits, or high heat.',
  },
  {
    icon: Leaf,
    title: `Tested in ${COMPANY_INFO.city}`,
    desc: 'Every pack passes voltage, charging, and load checks before we pack and ship.',
  },
  {
    icon: Headphones,
    title: 'Direct Team Support',
    desc: 'Chat directly with our technical team on WhatsApp or call for fitment help.',
  },
];

// ─── Lead-Acid vs LiFePO4 Simple Comparison ───────────────────────────────────
const COMPARISON_ROWS = [
  { feature: 'Battery Life', lifepo4: `${BATTERY_STANDARDS.deepCycleRange} Cycles`, leadAcid: '~300–500 Cycles' },
  { feature: 'Weight', lifepo4: 'Up to 60–70% Lighter', leadAcid: 'Heavy & Bulky' },
  { feature: 'Maintenance', lifepo4: 'Sealed (No Water Fill)', leadAcid: 'Needs Regular Checks' },
  { feature: 'Safety Control', lifepo4: 'Built-In Smart BMS', leadAcid: 'No Electronics Safety' },
  { feature: 'Charging', lifepo4: 'Fast & Steady Charge', leadAcid: 'Slow Charging' },
];

// ─── Trust Marquee Items ──────────────────────────────────────────────────────
const TRUST_ITEMS = [
  `Grade-A ${BATTERY_STANDARDS.chemistry} Cells`,
  'Smart BMS Protection',
  `${BATTERY_STANDARDS.deepCycleRange} Deep Cycles`,
  'Tested Before Dispatch',
  CANONICAL_CATEGORIES[4].label,
  `Made in ${COMPANY_INFO.shortLocation}`,
];

// ─── Top Buyer FAQs (Deep technical/warranty rules live on About & Warranty) ──
const FAQS = [
  {
    q: `What is a ${BATTERY_STANDARDS.chemistry} battery?`,
    a: `${BATTERY_STANDARDS.chemistryFull} is a safe, long-life lithium battery type. It handles heat better than regular lithium or old lead-acid batteries and delivers ${BATTERY_STANDARDS.deepCycleRange} deep cycles.`,
  },
  {
    q: 'Can I replace my old lead-acid battery directly?',
    a: 'In most bikes, sprayers, and inverters, yes — as long as voltage, charger, and load match. Message us on WhatsApp and we will confirm the right fit.',
  },
  {
    q: 'Do you make custom battery sizes?',
    a: `Yes. Use our Custom Battery Builder page to share your required voltage, Ah capacity, and box size, and our ${COMPANY_INFO.city} team will quote and build it.`,
  },
  {
    q: 'Can shop owners and dealers order in bulk?',
    a: 'Yes. We supply shops, mechanics, and distributors with wholesale factory rates and GST billing. Apply on our Partner page.',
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
  const activeMode = HERO_MODES.find((m) => m.id === activeModeId) ?? HERO_MODES[0];
  const coreCategories = CANONICAL_CATEGORIES.slice(0, 4);

  return (
    <>
      {/* ── 1. Interactive Split Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left: Clear Brand Pitch & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold tracking-wider uppercase mb-4">
                <span className="w-2 h-2 rounded-full bg-[#00d26a] animate-pulse" />
                {BATTERY_STANDARDS.chemistry} Battery Manufacturer · {COMPANY_INFO.shortLocation}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#151e16] leading-[1.15] tracking-tight mb-4">
                Safe, Long-Life{' '}
                <span className="text-[#006d34]">{BATTERY_STANDARDS.chemistry} Batteries</span>
              </h1>

              <p className="text-sm sm:text-lg text-[#3c4a3d] leading-relaxed mb-6 max-w-xl">
                Reliable lithium packs for bike self-start, agri sprayer pumps, solar storage, and
                inverter backup — built and tested in {COMPANY_INFO.city}.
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
                  href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I would like to know more about your battery range.`)}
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
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">
                    {BATTERY_STANDARDS.deepCycleRange}
                  </p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Deep Cycles</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">Smart BMS</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Safety Inside</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">100% QC</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">{COMPANY_INFO.city} Built</p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Hardware Use-Case Switcher */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#151e16] text-white p-4 sm:p-6 border border-[#2a382c] shadow-lg relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#00d26a]/15 blur-2xl"
                />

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

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <Link
                      to={activeMode.ctaTo}
                      className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all"
                    >
                      {activeMode.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="text-[11px] font-mono text-[#bbcbba] text-center sm:text-right">
                      Grade-A {BATTERY_STANDARDS.chemistry} • Direct Support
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
              Why {COMPANY_INFO.shortName}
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
                {BATTERY_STANDARDS.chemistry} vs Old Lead-Acid
              </h2>
              <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed mb-5">
                Old acid batteries lose power quickly, feel heavy, and need water refills. Our{' '}
                {BATTERY_STANDARDS.chemistry} batteries are sealed, lighter, and built to last years longer.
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
              <div className="grid grid-cols-3 bg-[#151e16] text-white text-[11px] sm:text-xs font-mono uppercase tracking-wider px-3.5 sm:px-5 py-3">
                <span>Feature</span>
                <span className="text-[#00d26a] font-bold">
                  DEV {BATTERY_STANDARDS.chemistry}
                </span>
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

      {/* ── 5. Canonical Category Router (4 Core Categories) ──────────────────── */}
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
              Tap any category below to view matching battery packs in our live catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {coreCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.value];
              return (
                <Link to={cat.route} key={cat.value} className="group block h-full">
                  <Card hover className="h-full">
                    <CardBody className="p-4 sm:p-5 flex flex-col h-full">
                      <div className="w-10 h-10 rounded-xl bg-[#e7f1e4] border border-[#dce5d9] flex items-center justify-center mb-3.5 group-hover:bg-[#006d34] group-hover:text-white text-[#006d34] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-[#151e16] text-base mb-1.5 group-hover:text-[#006d34] transition-colors">
                        {cat.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed mb-4 flex-1">
                        {cat.shortDesc}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006d34]">
                        View Category
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </CardBody>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. Concise Deep-Link Band (Full Details Live on About & Warranty) ─── */}
      <section className="bg-white py-10 sm:py-14 border-t border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-6">
            <Link
              to={ROUTES.ABOUT}
              className="group rounded-2xl bg-[#f9fdf7] border border-[#dce5d9] hover:border-[#006d34] p-5 flex items-start justify-between gap-4 transition-all"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#006d34] mb-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  Inside Our {COMPANY_INFO.city} Workshop
                </span>
                <h2 className="text-lg font-bold text-[#151e16] group-hover:text-[#006d34] transition-colors">
                  See How Every Pack Is Built &amp; Tested
                </h2>
                <p className="text-xs sm:text-sm text-[#6c7b6c] mt-1 leading-relaxed">
                  Explore our 4-layer pack anatomy and 6-stage assembly &amp; quality inspection tour.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#006d34] shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to={ROUTES.WARRANTY}
              className="group rounded-2xl bg-[#f9fdf7] border border-[#dce5d9] hover:border-[#006d34] p-5 flex items-start justify-between gap-4 transition-all"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#006d34] mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Care &amp; Warranty Policy
                </span>
                <h2 className="text-lg font-bold text-[#151e16] group-hover:text-[#006d34] transition-colors">
                  Charging Rules, Safety Tips &amp; Claims
                </h2>
                <p className="text-xs sm:text-sm text-[#6c7b6c] mt-1 leading-relaxed">
                  Read the {BATTERY_STANDARDS.charger12vMax} charger rule, 8 daily care tips, and covered vs not covered terms.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#006d34] shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* ── Dual Conversion Path: Custom Build + Dealer Orders ──────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-2xl bg-[#006d34] text-white p-5 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold mb-2">
                  <Wrench className="w-4 h-4" />
                  Custom Sizing
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-2">
                  Need {CANONICAL_CATEGORIES[4].label}?
                </h2>
                <p className="text-xs sm:text-sm text-[#d1fae5] leading-relaxed mb-5">
                  Tell us your required voltage, Ah capacity, and box size. Our {COMPANY_INFO.city}{' '}
                  team will design and build a pack for your setup.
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
                  href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I need a custom battery pack.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/35 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon />
                  WhatsApp Specs
                </a>
              </div>
            </div>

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
                  href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I am interested in bulk or dealer orders.`)}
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

      {/* ── 7. Top Buyer FAQ (4 concise items) ────────────────────────────────── */}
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
              Looking for charger &amp; warranty rules?{' '}
              <Link to={ROUTES.WARRANTY} className="text-[#006d34] font-semibold hover:underline">
                Open Warranty &amp; Care →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
