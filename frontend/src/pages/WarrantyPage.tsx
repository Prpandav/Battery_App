import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
  Wrench,
  XCircle,
  Zap,
} from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { APP_NAME, APP_YEAR, ROUTES, WHATSAPP_CONFIG } from '../constants';
import { getWhatsAppLink } from '../utils';

// ─── Interactive Warranty Helper Options ──────────────────────────────────────
const BATTERY_TYPES = [
  '2W Self-Start Bike',
  'Agri Sprayer Pump',
  'Solar / Inverter Pack',
  'Custom LiFePO₄ Pack',
];

const ISSUE_OPTIONS = [
  'Not Charging',
  'Low Backup / Power Drop',
  'Bike Not Cranking',
  'BMS Cutoff / Other',
];

// ─── Clear Covered vs Not Covered Rules ───────────────────────────────────────
type CoverageTab = 'all' | 'covered' | 'not-covered';

const COVERED_ITEMS = [
  'Manufacturing defects in LiFePO₄ cells or internal wiring under normal use.',
  'Built-in Smart BMS faults occurring under rated voltage and load conditions.',
  'Verified capacity or voltage faults within your battery’s stated warranty period.',
  'Workmanship issues inspected and confirmed by our Surat technical team.',
];

const NOT_COVERED_ITEMS = [
  'Using an incompatible or wrong-voltage charger (such as a lead-acid charger).',
  'Physical damage from dropping, crushing, accidents, or broken outer casing.',
  'Water damage, rain exposure, submerged packs, or severe short-circuit misuse.',
  'Opening, cutting, or modifying the sealed battery pack or BMS wiring.',
  'Resold or second-hand units (warranty stays valid only for the original buyer).',
];

// ─── 3-Step Claim Flow ────────────────────────────────────────────────────────
const CLAIM_STEPS = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Send Issue on WhatsApp',
    desc: 'Share your battery type, bill/purchase details, and a short photo or video of the issue.',
  },
  {
    num: '02',
    icon: Wrench,
    title: 'Quick Team Check',
    desc: 'Our Surat team checks charger compatibility, voltage behavior, and warranty eligibility.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Inspection & Support',
    desc: 'If it qualifies as a manufacturing issue, we guide you through repair or replacement steps.',
  },
];

// ─── Direct Support Topics (Actionable WhatsApp Shortcuts) ───────────────────
const SUPPORT_TOPICS = [
  {
    icon: Zap,
    title: 'Charger Compatibility',
    desc: 'Confirm the exact charger voltage and amp rating before plugging in your LiFePO₄ pack.',
    waMessage: 'Hello DEV Lithium Battery, please help me confirm the right charger for my battery.',
  },
  {
    icon: BatteryCharging,
    title: 'Daily Usage & Care',
    desc: 'Get clear tips on safe charging, proper storage, and getting 2,000+ cycles from your pack.',
    waMessage: 'Hello DEV Lithium Battery, I need guidance on proper battery usage and charging.',
  },
  {
    icon: ShieldCheck,
    title: 'Warranty Claim Help',
    desc: 'Check warranty coverage from your purchase details and get step-by-step claim assistance.',
    waMessage: 'Hello DEV Lithium Battery, I want to check or claim warranty for my battery.',
  },
  {
    icon: HelpCircle,
    title: 'BMS & Fitment Help',
    desc: 'Facing BMS auto-cutoff or wiring questions on your bike, sprayer, or inverter? Ask us directly.',
    waMessage: 'Hello DEV Lithium Battery, I have a technical question about BMS cutoff or fitment.',
  },
];

// ─── Full Policy Summary Points ───────────────────────────────────────────────
const FULL_POLICY_POINTS = [
  'Warranty applies to manufacturing defects in the battery pack and BMS under normal operating conditions.',
  'Warranty does not cover physical damage, water damage, misuse, incorrect charging, or customer modifications.',
  'Using an incorrect charger or wrong charging voltage voids the warranty.',
  'Warranty is valid only for the original purchaser and is non-transferable.',
  'To claim warranty, contact DEV Lithium Battery via WhatsApp or phone with a clear description of the issue.',
  'DEV Lithium Battery will inspect and assess whether the issue qualifies under warranty.',
  'Warranty periods vary by product and are specified at the time of purchase.',
];

export default function WarrantyPage() {
  const [selectedBattery, setSelectedBattery] = useState<string>(BATTERY_TYPES[0]);
  const [selectedIssue, setSelectedIssue] = useState<string>(ISSUE_OPTIONS[0]);
  const [orderNote, setOrderNote] = useState<string>('');
  const [coverageTab, setCoverageTab] = useState<CoverageTab>('all');
  const [showFullTerms, setShowFullTerms] = useState<boolean>(false);

  const builtWhatsAppMessage = [
    'Hello DEV Lithium Battery, I need warranty / technical support.',
    `• Battery Type: ${selectedBattery}`,
    `• Issue: ${selectedIssue}`,
    orderNote.trim() ? `• Details / Purchase Info: ${orderNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const showCovered = coverageTab === 'all' || coverageTab === 'covered';
  const showNotCovered = coverageTab === 'all' || coverageTab === 'not-covered';

  return (
    <>
      {/* ── 1. Split Hero + Interactive Claim Helper Card ─────────────────────── */}
      <section className="bg-white py-8 sm:py-14 lg:py-20 border-b border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left: Clear Overview & Highlights */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold uppercase tracking-wider mb-3.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Warranty &amp; Support • Updated {APP_YEAR}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#151e16] leading-[1.15] tracking-tight mb-4">
                Clear Warranty.{' '}
                <span className="text-[#006d34]">Fast Team Support.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#3c4a3d] leading-relaxed mb-3 max-w-xl">
                Every <strong>{APP_NAME}</strong> pack is tested before dispatch. If you ever run
                into a charging issue, BMS cutoff, or suspected defect, our Surat team helps you
                directly without confusing paperwork.
              </p>
              <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed mb-6 max-w-xl">
                Warranty period depends on your specific battery model (shared at purchase) and
                covers original buyers for manufacturing and BMS defects.
              </p>

              {/* 3 Quick Highlight Chips */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 max-w-lg">
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">Cells + BMS</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Defect Cover</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">Direct Help</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">WhatsApp / Call</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-sm sm:text-base font-bold text-[#006d34]">As Per Bill</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Original Buyer</p>
                </div>
              </div>

              {/* Direct Call Fallback */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={`tel:${WHATSAPP_CONFIG.number.replace(/\s+/g, '')}`}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#bbcbba] bg-white text-sm font-semibold text-[#151e16] hover:bg-[#f3fcef] active:scale-[0.98] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#006d34]" />
                  Call {WHATSAPP_CONFIG.number}
                </a>
                <span className="text-xs font-mono text-[#6c7b6c] text-center sm:text-left">
                  Mon–Sat • 9:00 AM – 6:00 PM IST
                </span>
              </div>
            </div>

            {/* Right: Interactive Dark Warranty / Support Builder */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#151e16] text-white p-4 sm:p-6 border border-[#2a382c] shadow-lg relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#00d26a]/15 blur-2xl"
                />

                <div className="relative flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    Quick Claim &amp; Help Builder
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#e7f1e4]">
                    1-TAP WHATSAPP
                  </span>
                </div>

                {/* Step 1: Select Battery Type */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-[#eaf3e7] mb-2">
                    1. Which battery do you have?
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {BATTERY_TYPES.map((type) => {
                      const active = selectedBattery === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedBattery(type)}
                          className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold transition-all active:scale-95 ${
                            active
                              ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                              : 'bg-white/10 text-[#e7f1e4] hover:bg-white/15'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Select Issue */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-[#eaf3e7] mb-2">
                    2. What help do you need?
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ISSUE_OPTIONS.map((issue) => {
                      const active = selectedIssue === issue;
                      return (
                        <button
                          key={issue}
                          type="button"
                          onClick={() => setSelectedIssue(issue)}
                          className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold transition-all active:scale-95 ${
                            active
                              ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                              : 'bg-white/10 text-[#e7f1e4] hover:bg-white/15'
                          }`}
                        >
                          {issue}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Optional Details */}
                <div className="mb-4">
                  <label
                    htmlFor="warranty-order-note"
                    className="block text-xs font-medium text-[#eaf3e7] mb-1.5"
                  >
                    3. Model / purchase date (optional)
                  </label>
                  <input
                    id="warranty-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="e.g. 12.8V 5Ah Bike Pack, bought March 2026"
                    className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-[#bbcbba]/60 focus:outline-none focus:border-[#00d26a] transition-colors"
                  />
                </div>

                {/* Live Summary Box + WhatsApp Action */}
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 mb-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#00d26a] mb-1">
                    Ready Message Preview
                  </p>
                  <p className="text-xs text-[#bbcbba] leading-relaxed">
                    <span className="text-white font-semibold">{selectedBattery}</span> ·{' '}
                    <span className="text-white font-semibold">{selectedIssue}</span>
                    {orderNote.trim() ? ` · ${orderNote.trim()}` : ''}
                  </p>
                </div>

                <a
                  href={getWhatsAppLink(builtWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00d26a] text-[#151e16] text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Send Query on WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Interactive Covered vs Not Covered Switcher ────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
                Simple Coverage Rules
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
                What Is Covered vs Not Covered
              </h2>
            </div>

            {/* Filter Switcher Pills */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
              {[
                { id: 'all' as CoverageTab, label: 'Compare Both' },
                { id: 'covered' as CoverageTab, label: 'Covered (Yes)' },
                { id: 'not-covered' as CoverageTab, label: 'Not Covered (No)' },
              ].map((tab) => {
                const active = coverageTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCoverageTab(tab.id)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all active:scale-95 ${
                      active
                        ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                        : 'bg-white text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid gap-4 sm:gap-6 ${
              coverageTab === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl'
            }`}
          >
            {/* Covered Card */}
            {showCovered && (
              <div
                key="covered"
                className="animate-fade-slide-up rounded-2xl bg-white border border-[#006d34]/30 p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#e6f7ec] flex items-center justify-center text-[#006d34]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#151e16] text-base">Covered Under Warranty</h3>
                    <p className="text-xs text-[#6c7b6c]">Normal use during your warranty period</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {COVERED_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3c4a3d]">
                      <CheckCircle2 className="w-4 h-4 text-[#006d34] mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Not Covered Card */}
            {showNotCovered && (
              <div
                key="not-covered"
                className="animate-fade-slide-up rounded-2xl bg-white border border-[#dce5d9] p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#ffdad6]/70 flex items-center justify-center text-[#ba1a1a]">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#151e16] text-base">Not Covered (Voids Warranty)</h3>
                    <p className="text-xs text-[#6c7b6c]">Damage caused outside normal operation</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {NOT_COVERED_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3c4a3d]">
                      <XCircle className="w-4 h-4 text-[#ba1a1a] mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Charger Safety Warning Banner */}
          <div className="mt-5 flex items-start gap-3 p-4 rounded-2xl bg-[#fef3c7] border border-[#f59e0b]/40 shadow-sm">
            <AlertTriangle className="w-5 h-5 text-[#d97706] mt-0.5 shrink-0" />
            <p className="text-xs sm:text-sm text-[#92400e] leading-relaxed">
              <strong>Important Charger Rule:</strong> Always use a LiFePO₄ charger matched to your
              battery voltage (for example, <strong>14.4V–14.6V max</strong> for a 12.8V battery).
              Using a wrong charger can damage cells or void warranty.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. How to Claim Warranty (3 Steps) ────────────────────────────────── */}
      <section className="bg-white py-10 sm:py-14 border-y border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-6 sm:mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-[#e6f7ec] text-[#006d34] text-[11px] font-mono font-bold tracking-wider uppercase mb-2">
              Fast Claim Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
              How to Get Warranty Support in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            {CLAIM_STEPS.map(({ num, icon: Icon, title, desc }) => (
              <div
                key={num}
                className="rounded-2xl bg-[#f9fdf7] border border-[#dce5d9] p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#006d34] text-white text-xs font-mono font-bold">
                      {num}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#e7f1e4] flex items-center justify-center text-[#006d34]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-bold text-[#151e16] text-base mb-1.5">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Actionable Support Topics + Expandable Policy Terms ────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-6 sm:mb-8">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
              Need Help With Something Specific?
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
              Tap Any Support Topic
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-8">
            {SUPPORT_TOPICS.map(({ icon: Icon, title, desc, waMessage }) => (
              <a
                key={title}
                href={getWhatsAppLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <Card hover className="h-full">
                  <CardBody className="p-4 sm:p-5 flex flex-col h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#e7f1e4] flex items-center justify-center text-[#006d34] group-hover:bg-[#006d34] group-hover:text-white transition-colors mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#151e16] text-sm sm:text-base mb-1.5 group-hover:text-[#006d34] transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs text-[#6c7b6c] leading-relaxed mb-4 flex-1">{desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006d34]">
                      Ask on WhatsApp
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </CardBody>
                </Card>
              </a>
            ))}
          </div>

          {/* Collapsible Official Policy Summary */}
          <div className="rounded-2xl bg-white border border-[#dce5d9] overflow-hidden shadow-sm">
            <button
              type="button"
              onClick={() => setShowFullTerms(!showFullTerms)}
              aria-expanded={showFullTerms}
              className="w-full min-h-[52px] flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 text-left hover:bg-[#f9fdf7] transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#006d34] shrink-0" />
                <span className="font-bold text-[#151e16] text-sm sm:text-base">
                  Read Complete Warranty Terms ({FULL_POLICY_POINTS.length} Points)
                </span>
              </div>
              {showFullTerms ? (
                <ChevronUp className="w-4 h-4 text-[#006d34] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#006d34] shrink-0" />
              )}
            </button>

            {showFullTerms && (
              <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-[#eef5ec] space-y-2.5 animate-fade-slide-up">
                {FULL_POLICY_POINTS.map((point, index) => (
                  <p key={index} className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed flex gap-2.5">
                    <span className="font-mono font-semibold text-[#006d34] shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </p>
                ))}
                <p className="pt-3 text-xs text-[#6c7b6c] border-t border-[#eef5ec]">
                  {APP_NAME} may update this warranty policy when needed. Browse{' '}
                  <Link to={ROUTES.PRODUCTS} className="text-[#006d34] font-semibold hover:underline">
                    Our Batteries
                  </Link>{' '}
                  or visit{' '}
                  <Link to={ROUTES.CONTACT} className="text-[#006d34] font-semibold hover:underline">
                    Contact Us
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
