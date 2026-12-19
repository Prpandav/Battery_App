import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Battery,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import {
  BATTERY_STANDARDS,
  COMPANY_INFO,
  ROUTES,
} from '../constants';
import { getWhatsAppLink } from '../utils';

// ─── Interactive Pack Anatomy Layers (Hero Card) ──────────────────────────────
const PACK_LAYERS = [
  {
    id: 'cells',
    num: '01',
    tab: 'Cells',
    badge: 'CORE POWER',
    icon: Battery,
    title: `Grade-A ${BATTERY_STANDARDS.chemistry} Cells`,
    summary: `Every pack starts with matched Lithium Iron Phosphate cells chosen for steady power, lower heat, and ${BATTERY_STANDARDS.deepCycleRange} deep cycles.`,
    checks: ['Matched cell voltage', 'Safe thermal chemistry', 'Zero acid or fumes'],
  },
  {
    id: 'welding',
    num: '02',
    tab: 'Assembly',
    badge: 'SOLID BUILD',
    icon: Layers,
    title: 'Clean Spot Welding & Insulation',
    summary:
      'Cells are arranged cleanly, welded with strong strips, and wrapped in protective insulation so vibration never loosens connections.',
    checks: ['Firm busbar welds', 'Shock-safe padding', 'Neat internal wiring'],
  },
  {
    id: 'bms',
    num: '03',
    tab: 'Smart BMS',
    badge: 'ELECTRONIC SAFETY',
    icon: Cpu,
    title: 'Built-In Smart BMS Protection',
    summary:
      'Every battery includes a matched Battery Management System board that automatically protects against wrong use or overcharging.',
    checks: ['Overcharge cutoff', 'Short-circuit safety', 'Balanced charging'],
  },
  {
    id: 'qc',
    num: '04',
    tab: 'Testing',
    badge: `${COMPANY_INFO.city.toUpperCase()} QC`,
    icon: Activity,
    title: 'Checked Under Real Load',
    summary: `Before sealing and dispatch from ${COMPANY_INFO.city}, we check voltage output, charging cut-off, and real load stability on every battery pack.`,
    checks: ['Full charge verify', 'Discharge load check', 'Connector inspection'],
  },
];

// ─── Surat Quality Focus (Distinct from Home feature grid) ────────────────────
const QUALITY_FOCUS = [
  {
    icon: Battery,
    title: `100% ${BATTERY_STANDARDS.chemistry} Specialization`,
    desc: `We focus exclusively on ${BATTERY_STANDARDS.chemistryFull} packs rather than mixing risky chemistries.`,
  },
  {
    icon: Wrench,
    title: 'Built Around Real Fitment',
    desc: 'Packs are assembled around your box size, connector plug, and real working current draw.',
  },
  {
    icon: Users,
    title: 'Direct Factory Accountability',
    desc: `When you buy from us, you speak directly with the ${COMPANY_INFO.city} team that built and tested your pack.`,
  },
];

// ─── Workshop & Process Filter Categories ─────────────────────────────────────
type StageCategory = 'all' | 'prep' | 'build' | 'testing';

const STAGE_FILTERS: { id: StageCategory; label: string }[] = [
  { id: 'all', label: 'All Stages (6)' },
  { id: 'prep', label: 'Cell Prep' },
  { id: 'build', label: 'Assembly & BMS' },
  { id: 'testing', label: 'Testing & Packing' },
];

const WORKSHOP_STAGES = [
  {
    num: '01',
    category: 'prep' as StageCategory,
    tag: 'Cell Prep',
    icon: Battery,
    title: 'Cell Selection & Matching',
    shortDesc: `Checking individual ${BATTERY_STANDARDS.chemistry} cells so every cell works evenly together.`,
    detailDesc: `Strong battery life starts before assembly. We check individual Grade-A ${BATTERY_STANDARDS.chemistry} cells so each pack uses well-matched cells without weak links.`,
    checkpoints: ['Check resting voltage of cells', 'Group matched cells together', 'Visual body inspection'],
  },
  {
    num: '02',
    category: 'build' as StageCategory,
    tag: 'Assembly & BMS',
    icon: Zap,
    title: 'Spot Welding & Busbar Fit',
    shortDesc: 'Clean spot welds and insulated layouts built to handle bike and field vibration.',
    detailDesc:
      'Cells are secured inside spacers and connected with clean welds. Proper insulation keeps cell terminals separated even on rough Indian roads or farm fields.',
    checkpoints: ['Secure cell holders & spacing', 'Strong multi-point spot welds', 'Heat-resistant insulation layers'],
  },
  {
    num: '03',
    category: 'build' as StageCategory,
    tag: 'Assembly & BMS',
    icon: Cpu,
    title: 'Smart BMS & Neat Wiring',
    shortDesc: 'Installing the right BMS board matched to your bike starter, pump, or inverter load.',
    detailDesc:
      'Each pack gets a BMS rated for its actual working load — high cranking output for 2W self-start bikes or steady deep-cycle current for sprayers and inverters.',
    checkpoints: ['Matched amp rating for load', 'Clean balance wire soldering', 'Over-current & short safety'],
  },
  {
    num: '04',
    category: 'testing' as StageCategory,
    tag: 'Testing & Packing',
    icon: Activity,
    title: 'Voltage & Charging Check',
    shortDesc: 'Verifying proper full-charge cutoff and steady discharge behavior under load.',
    detailDesc:
      'Every battery is tested on the bench to confirm it charges smoothly, stops cleanly at full voltage, and powers connected loads without dropping out early.',
    checkpoints: ['Full-charge cutoff verification', 'Load test under real draw', 'Zero abnormal heating check'],
  },
  {
    num: '05',
    category: 'testing' as StageCategory,
    tag: 'Testing & Packing',
    icon: ShieldCheck,
    title: 'Outer Case & Terminal Seal',
    shortDesc: 'Clean enclosure sealing, sturdy terminals, and clear label & care stickers.',
    detailDesc:
      'Tested packs are sealed cleanly inside tough outer cases with correct terminal connectors, voltage rating labels, and simple care instructions.',
    checkpoints: ['Shock-resistant outer casing', 'Clear polarity markings (+ / -)', 'Easy-to-read spec label'],
  },
  {
    num: '06',
    category: 'testing' as StageCategory,
    tag: 'Testing & Packing',
    icon: PackageCheck,
    title: 'Protective Dispatch & Help',
    shortDesc: `Safe foam packaging from ${COMPANY_INFO.city} with direct WhatsApp support after delivery.`,
    detailDesc: `Orders leave our ${COMPANY_INFO.city} workshop packed securely for single buyers or bulk dealer shipments, backed by our direct helpline for charger and fitment help.`,
    checkpoints: ['Cushioned transit packaging', 'Single & dealer dispatch ready', 'Direct WhatsApp care helpline'],
  },
];

export default function AboutPage() {
  const [activeLayerId, setActiveLayerId] = useState<string>(PACK_LAYERS[0].id);
  const [activeFilter, setActiveFilter] = useState<StageCategory>('all');
  const [selectedStageNum, setSelectedStageNum] = useState<string | null>(null);

  const activeLayer = PACK_LAYERS.find((l) => l.id === activeLayerId) ?? PACK_LAYERS[0];
  const ActiveLayerIcon = activeLayer.icon;

  const filteredStages =
    activeFilter === 'all'
      ? WORKSHOP_STAGES
      : WORKSHOP_STAGES.filter((stage) => stage.category === activeFilter);

  const selectedIndex =
    selectedStageNum === null
      ? -1
      : WORKSHOP_STAGES.findIndex((s) => s.num === selectedStageNum);
  const selectedStage = selectedIndex >= 0 ? WORKSHOP_STAGES[selectedIndex] : null;

  useEffect(() => {
    if (!selectedStage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedStageNum(null);
      } else if (e.key === 'ArrowRight') {
        const next = WORKSHOP_STAGES[(selectedIndex + 1) % WORKSHOP_STAGES.length];
        setSelectedStageNum(next.num);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          WORKSHOP_STAGES[
            (selectedIndex - 1 + WORKSHOP_STAGES.length) % WORKSHOP_STAGES.length
          ];
        setSelectedStageNum(prev.num);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStage, selectedIndex]);

  return (
    <>
      {/* ── 1. Split Hero + Interactive Pack Anatomy Card ─────────────────────── */}
      <section className="bg-white py-8 sm:py-14 lg:py-20 border-b border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold uppercase tracking-wider mb-3.5">
                <MapPin className="w-3.5 h-3.5" />
                {COMPANY_INFO.location}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#151e16] leading-[1.15] tracking-tight mb-4">
                Built for Longer Life.{' '}
                <span className="text-[#006d34]">Safe {BATTERY_STANDARDS.chemistry} Power.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#3c4a3d] leading-relaxed mb-3 max-w-xl">
                <strong>{COMPANY_INFO.name}</strong> engineers, assembles, and tests dependable{' '}
                {BATTERY_STANDARDS.chemistry} battery packs in {COMPANY_INFO.city} for practical
                everyday Indian use.
              </p>
              <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed mb-6 max-w-xl">
                No shortcuts inside the box — every unit goes through cell matching, clean spot
                welding, matched BMS protection, and real load testing before dispatch.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 max-w-lg">
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">
                    {BATTERY_STANDARDS.chemistry}
                  </p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Only Chemistry</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">
                    {BATTERY_STANDARDS.deepCycleRange}
                  </p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">Deep Cycles</p>
                </div>
                <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] px-3 py-2.5">
                  <p className="text-xs sm:text-base font-bold text-[#006d34]">Direct</p>
                  <p className="text-[11px] font-mono text-[#3c4a3d]">{COMPANY_INFO.city} Team</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
                <Link
                  to={ROUTES.PRODUCTS}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#006d34] text-white text-sm font-semibold hover:bg-[#005a2b] active:scale-[0.98] transition-all shadow-sm"
                >
                  Explore Our Batteries
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I want to learn more about your company and batteries.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#25D366] bg-white text-sm font-semibold text-[#006d34] hover:bg-[#f3fcef] active:scale-[0.98] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  WhatsApp {COMPANY_INFO.city} Team
                </a>
              </div>
            </div>

            {/* Right: Interactive Dark Anatomy Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#151e16] text-white p-4 sm:p-6 border border-[#2a382c] shadow-lg relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#00d26a]/15 blur-2xl"
                />

                <div className="relative flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src="/logo.png"
                      alt={`${COMPANY_INFO.name} Logo`}
                      className="w-9 h-9 rounded-full bg-white p-0.5 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#00d26a] font-semibold">
                        Inside Every Pack
                      </p>
                      <p className="text-xs text-[#bbcbba] truncate">Tap a layer to inspect</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#e7f1e4] shrink-0">
                    {activeLayer.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-2.5 mb-4 border-b border-white/10">
                  {PACK_LAYERS.map((layer) => {
                    const active = layer.id === activeLayer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-95 ${
                          active
                            ? 'bg-[#00d26a] text-[#151e16] shadow-sm'
                            : 'bg-white/10 text-[#e7f1e4] hover:bg-white/15'
                        }`}
                      >
                        {layer.num} · {layer.tab}
                      </button>
                    );
                  })}
                </div>

                <div key={activeLayer.id} className="animate-fade-slide-up space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00d26a]/15 border border-[#00d26a]/30 flex items-center justify-center shrink-0">
                      <ActiveLayerIcon className="w-5 h-5 text-[#00d26a]" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {activeLayer.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#bbcbba] mt-1 leading-relaxed">
                        {activeLayer.summary}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeLayer.checks.map((check) => (
                      <div
                        key={check}
                        className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-[#eaf3e7] font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00d26a] shrink-0" />
                        <span>{check}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Engineering Focus (3 Concise Principles) ───────────────────────── */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-7 sm:mb-10 max-w-xl">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
              How We Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
              Honest Engineering, Built for Real Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            {QUALITY_FOCUS.map(({ icon: Icon, title, desc }) => (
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

      {/* ── 3. Interactive Workshop & Quality Process (Single Source Owner) ───── */}
      <section className="bg-white py-10 sm:py-14 lg:py-20 border-y border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#e6f7ec] text-[#006d34] text-[11px] font-mono font-bold tracking-wider uppercase mb-2">
                6-Stage Workshop Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">
                How Your Battery Is Built in {COMPANY_INFO.city}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6c7b6c]">
                Filter by stage below, or tap any card to see what we check.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
              {STAGE_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all active:scale-95 ${
                      active
                        ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                        : 'bg-[#f3fcef] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {filteredStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setSelectedStageNum(stage.num)}
                  className="group text-left rounded-2xl bg-[#f9fdf7] hover:bg-white border border-[#dce5d9] hover:border-[#006d34] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#006d34] text-white text-xs font-mono font-bold">
                          {stage.num}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider">
                          {stage.tag}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-[#e7f1e4] flex items-center justify-center text-[#006d34] group-hover:bg-[#006d34] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-bold text-[#151e16] text-base mb-1.5 group-hover:text-[#006d34] transition-colors">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">
                      {stage.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#eef5ec] flex items-center justify-between text-xs font-semibold text-[#006d34]">
                    <span>Tap to view checkpoints</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Bottom CTA Band ────────────────────────────────────────────────── */}
      <section className="bg-[#006d34] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Have a Battery Requirement or Dealer Query?
          </h2>
          <p className="text-[#d1fae5] mb-6 max-w-lg mx-auto text-xs sm:text-sm leading-relaxed">
            Share your voltage, Ah capacity, or box size with our {COMPANY_INFO.city} team for fast
            pricing and fitment advice.
          </p>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 justify-center max-w-md sm:max-w-none mx-auto">
            <a
              href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I have a battery requirement.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00d26a] text-[#151e16] font-bold text-sm hover:bg-[#2fe378] active:scale-[0.98] transition-all shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link
              to={ROUTES.CUSTOM_BUILD}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-[#006d34] font-semibold text-sm hover:bg-[#f3fcef] active:scale-[0.98] transition-all"
            >
              Build Custom Pack
            </Link>
            <Link
              to={ROUTES.CONTACT}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-semibold text-sm hover:bg-white/10 active:scale-[0.98] transition-all"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>

      {/* ── Interactive Stage Inspection Modal ────────────────────────────────── */}
      {selectedStage && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedStageNum(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="stage-modal-title"
        >
          <div
            className="w-full max-w-lg max-h-[85dvh] overflow-y-auto rounded-2xl bg-white border border-[#dce5d9] shadow-2xl p-5 sm:p-6 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#006d34] text-white text-xs font-mono font-bold">
                  {selectedStage.num}
                </span>
                <div>
                  <span className="text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider">
                    {selectedStage.tag}
                  </span>
                  <h3 id="stage-modal-title" className="text-lg font-bold text-[#151e16] leading-snug">
                    {selectedStage.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStageNum(null)}
                aria-label="Close inspection dialog"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6c7b6c] hover:bg-[#f3fcef] hover:text-[#151e16] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#3c4a3d] leading-relaxed mb-4">
              {selectedStage.detailDesc}
            </p>

            <div className="rounded-xl bg-[#f3fcef] border border-[#dce5d9] p-4 mb-5">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#006d34] mb-2.5">
                Quality Checkpoints
              </p>
              <ul className="space-y-2">
                {selectedStage.checkpoints.map((cp) => (
                  <li key={cp} className="flex items-center gap-2 text-xs sm:text-sm text-[#151e16]">
                    <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0" />
                    {cp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#eef5ec]">
              <button
                type="button"
                onClick={() => {
                  const prev =
                    WORKSHOP_STAGES[
                      (selectedIndex - 1 + WORKSHOP_STAGES.length) % WORKSHOP_STAGES.length
                    ];
                  setSelectedStageNum(prev.num);
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#dce5d9] text-xs font-semibold text-[#151e16] hover:bg-[#f3fcef] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <span className="text-xs font-mono text-[#6c7b6c]">
                {selectedIndex + 1} / {WORKSHOP_STAGES.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  const next = WORKSHOP_STAGES[(selectedIndex + 1) % WORKSHOP_STAGES.length];
                  setSelectedStageNum(next.num);
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#006d34] text-white text-xs font-semibold hover:bg-[#005a2b] transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
