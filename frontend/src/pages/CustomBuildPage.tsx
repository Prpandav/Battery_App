import { useMemo, useState } from 'react';
import {
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Gauge,
  Layers,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { customBuildService } from '../services';
import { CHEMISTRY_OPTIONS } from '../constants';
import { useAsync } from '../hooks/useAsync';
import { getWhatsAppLink } from '../utils';
import type { CustomBuildFormData } from '../types';

const LIFEPO4_VALUE = CHEMISTRY_OPTIONS[0].value;
const LIFEPO4_CELL_VOLTAGE = 3.2;

const INITIAL_FORM: CustomBuildFormData = {
  name: '',
  email: '',
  phone: '',
  voltage: '',
  capacity: '',
  chemistry: LIFEPO4_VALUE,
  application: '',
  quantity: '',
  additionalRequirements: '',
};

const PROCESS_STEPS = [
  { num: '01', title: 'Share Needs', desc: 'Pick voltage, capacity & use' },
  { num: '02', title: 'Design Check', desc: 'Team checks safety & BMS' },
  { num: '03', title: 'Sample & Test', desc: 'Full load & heat testing' },
  { num: '04', title: 'Ready to Ship', desc: 'Quality check & delivery' },
];

const VOLTAGE_PRESETS = ['12.8', '24', '36', '48', '60', '72'];
const CAPACITY_PRESETS = ['6', '12', '24', '50', '100', '200'];
const APPLICATION_PRESETS = [
  'Bike / Two-Wheeler',
  'Agri Sprayer Pump',
  'Solar Storage',
  'Home UPS / Inverter',
  'Machine / Other',
];
const QUANTITY_PRESETS = ['1–5 Samples', '10–25 Units', '50+ Units', '100+ Bulk'];

const parseNumeric = (raw: string): number | null => {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  if (!cleaned) return null;
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) && num > 0 ? num : null;
};

const formatEnergy = (wh: number): string => {
  if (wh >= 1000) return `${(wh / 1000).toFixed(2)} kWh`;
  return `${Math.round(wh).toLocaleString('en-IN')} Wh`;
};

export default function CustomBuildPage() {
  const [form, setForm] = useState<CustomBuildFormData>(INITIAL_FORM);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<CustomBuildFormData | null>(null);
  const [activeStepHint, setActiveStepHint] = useState(0);
  const [success, setSuccess] = useState(false);
  const { isLoading, error, execute } = useAsync<null>();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const setField = <K extends keyof CustomBuildFormData>(key: K, value: CustomBuildFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await execute(async () => {
        await customBuildService.submit(form);
        setSubmittedSnapshot(form);
        setSuccess(true);
        return null;
      });
    } catch {
      // Error message is captured in useAsync state
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmittedSnapshot(null);
    setSuccess(false);
  };

  // Live pack calculations based on user inputs
  const telemetry = useMemo(() => {
    const volts = parseNumeric(form.voltage);
    const ampHours = parseNumeric(form.capacity);
    const totalWh = volts && ampHours ? volts * ampHours : null;
    const seriesCells = volts ? Math.max(1, Math.round(volts / LIFEPO4_CELL_VOLTAGE)) : null;

    const requiredFields = [form.voltage, form.capacity, form.application, form.name, form.email];
    const completedCount = requiredFields.filter((v) => v.trim().length > 0).length;
    const completionPct = Math.round((completedCount / requiredFields.length) * 100);

    const activeBars =
      (volts ? 2 : 0) + (ampHours ? 2 : 0) + (form.application.trim() ? 1 : 0);

    return {
      volts,
      ampHours,
      totalWh,
      seriesCells,
      completionPct,
      activeBars,
    };
  }, [form.voltage, form.capacity, form.application, form.name, form.email]);

  const handleWhatsAppDiscuss = (sourceForm: CustomBuildFormData) => {
    const volts = parseNumeric(sourceForm.voltage);
    const ampHours = parseNumeric(sourceForm.capacity);
    const estEnergy = volts && ampHours ? ` (~${formatEnergy(volts * ampHours)})` : '';
    const msg = `Hello! I want a Custom LiFePO4 Battery Pack:\n\n• Voltage: ${sourceForm.voltage || 'TBD'}V\n• Capacity: ${sourceForm.capacity || 'TBD'}Ah${estEnergy}\n• Battery Type: ${sourceForm.chemistry}\n• Use Case: ${sourceForm.application || 'Custom'}\n• Quantity: ${sourceForm.quantity || 'TBD'}${sourceForm.additionalRequirements ? `\n• Notes: ${sourceForm.additionalRequirements}` : ''}`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-8">
      {/* Page Header */}
      <header className="mb-6 sm:mb-7">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#00d26a] animate-pulse" />
          Custom LiFePO₄ Battery Packs • Surat, India
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Custom Battery Builder
            </h1>
            <p className="text-sm sm:text-[15px] text-[#6c7b6c] mt-1 max-w-2xl">
              Choose your required voltage, capacity, and box needs below. Our team will build and test a safe LiFePO₄ battery pack made for your product.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#3c4a3d] bg-white border border-[#dce5d9] rounded-xl px-3.5 py-2 shrink-0 self-start lg:self-auto shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#006d34]" />
            <span>Reply within 2 business days</span>
          </div>
        </div>

        {/* Interactive 4-Step Process Bar */}
        <div className="hidden md:grid grid-cols-4 gap-3 mt-5">
          {PROCESS_STEPS.map((step, idx) => {
            const isHighlighted = success ? true : idx === activeStepHint;
            return (
              <button
                key={step.num}
                type="button"
                onMouseEnter={() => setActiveStepHint(idx)}
                onFocus={() => setActiveStepHint(idx)}
                onClick={() => setActiveStepHint(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'bg-white border-[#006d34] shadow-sm ring-1 ring-[#006d34]/15'
                    : 'bg-white/75 border-[#dce5d9] hover:bg-white hover:border-[#bbcbba]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md transition-colors ${
                      isHighlighted
                        ? 'bg-[#006d34] text-white'
                        : 'bg-[#e7f1e4] text-[#006d34]'
                    }`}
                  >
                    STEP {step.num}
                  </span>
                  {idx === 0 && !success && (
                    <span className="text-[10px] font-mono text-[#006d34] font-semibold">
                      NOW
                    </span>
                  )}
                  {success && <CheckCircle2 className="w-4 h-4 text-[#006d34]" />}
                </div>
                <p className="font-semibold text-sm text-[#151e16]">{step.title}</p>
                <p className="text-xs text-[#6c7b6c] mt-0.5">{step.desc}</p>
              </button>
            );
          })}
        </div>
      </header>

      {/* Confirmation State */}
      {success && submittedSnapshot ? (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#006d34]/30 p-6 sm:p-8 shadow-sm animate-fade-slide-up">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#e7f1e4] border border-[#bbcbba] flex items-center justify-center mb-4">
              <Zap className="w-8 h-8 text-[#006d34]" />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#006d34] font-semibold">
              Request Sent
            </span>
            <h2 className="text-2xl font-bold text-[#151e16] mt-1">
              Thank You! We Got Your Details
            </h2>
            <p className="text-sm text-[#6c7b6c] mt-2 max-w-md">
              Our team will check your battery details and reply to{' '}
              <span className="font-medium text-[#151e16]">{submittedSnapshot.email}</span> within 2 business days.
            </p>
          </div>

          {/* Submitted Summary Ticket */}
          <div className="mt-6 rounded-xl bg-[#f3fcef] border border-[#dce5d9] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Voltage</p>
              <p className="text-sm font-bold text-[#151e16]">{submittedSnapshot.voltage}V</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Capacity</p>
              <p className="text-sm font-bold text-[#151e16]">{submittedSnapshot.capacity}Ah</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Type</p>
              <p className="text-sm font-bold text-[#006d34]">{submittedSnapshot.chemistry}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Use Case</p>
              <p className="text-sm font-bold text-[#151e16] truncate">
                {submittedSnapshot.application}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => handleWhatsAppDiscuss(submittedSnapshot)}
              className="w-full justify-center"
            >
              Send Copy on WhatsApp
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={handleReset}
              className="w-full justify-center"
            >
              Build Another Battery
            </Button>
          </div>
        </div>
      ) : (
        /* Split-Pane Configurator Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Mobile Compact Live Summary Strip */}
          <div className="lg:hidden rounded-2xl bg-[#151e16] text-white p-3.5 border border-[#2a382c] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#00d26a]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d26a] animate-pulse" />
                Live Battery Summary
              </span>
              <span className="text-[11px] font-mono text-[#bbcbba]">
                {telemetry.completionPct}% done
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center bg-white/5 rounded-xl p-2">
              <div>
                <p className="text-[9px] font-mono uppercase text-[#bbcbba]">Voltage</p>
                <p className="text-xs font-bold text-white">
                  {telemetry.volts ? `${telemetry.volts}V` : '— V'}
                </p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[9px] font-mono uppercase text-[#bbcbba]">Capacity</p>
                <p className="text-xs font-bold text-white">
                  {telemetry.ampHours ? `${telemetry.ampHours}Ah` : '— Ah'}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-mono uppercase text-[#bbcbba]">Total Power</p>
                <p className="text-xs font-bold text-[#00d26a]">
                  {telemetry.totalWh ? formatEnergy(telemetry.totalWh) : '— Wh'}
                </p>
              </div>
            </div>
          </div>

          {/* Left Column: Interactive Form (7 cols on Desktop) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-2xl border border-[#dce5d9] p-4 sm:p-6 lg:p-7 shadow-sm space-y-6"
          >
            {/* Form Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono font-semibold text-[#3c4a3d] uppercase tracking-wider">
                  Form Progress
                </span>
                <span className="font-mono font-bold text-[#006d34]">
                  {telemetry.completionPct}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#e7f1e4] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#006d34] to-[#00d26a] transition-all duration-500 ease-out"
                  style={{ width: `${telemetry.completionPct}%` }}
                />
              </div>
            </div>

            {/* Section 01: Battery Power & Type */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  01
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Battery Power &amp; Type
                </h2>
              </div>

              {/* Voltage + Capacity with Preset Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Voltage (V)"
                    name="voltage"
                    value={form.voltage}
                    onChange={handleChange}
                    placeholder="e.g. 48"
                    icon={<Zap className="w-4 h-4" />}
                    required
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {VOLTAGE_PRESETS.map((v) => {
                      const active = parseNumeric(form.voltage) === Number(v);
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setField('voltage', v)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-all duration-150 active:scale-95 ${
                            active
                              ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                              : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                          }`}
                        >
                          {v}V
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <Input
                    label="Capacity (Ah)"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    placeholder="e.g. 50"
                    icon={<BatteryCharging className="w-4 h-4" />}
                    required
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {CAPACITY_PRESETS.map((ah) => {
                      const active = parseNumeric(form.capacity) === Number(ah);
                      return (
                        <button
                          key={ah}
                          type="button"
                          onClick={() => setField('capacity', ah)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-all duration-150 active:scale-95 ${
                            active
                              ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                              : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                          }`}
                        >
                          {ah}Ah
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dedicated LiFePO4 Cell Type Highlight */}
              <div className="rounded-xl bg-[#f3fcef] border border-[#006d34]/30 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0" />
                    <span className="font-bold text-sm text-[#151e16]">
                      LiFePO₄ (Lithium Iron Phosphate)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#006d34] text-white text-[10px] font-mono font-semibold">
                    ONLY WE BUILD
                  </span>
                </div>
                <p className="text-xs text-[#3c4a3d] leading-relaxed">
                  All custom battery packs use safe Grade-A LiFePO₄ cells (3.2V per cell • 2,000+ cycles • high heat safety).
                </p>
              </div>
            </div>

            {/* Section 02: Usage & Quantity */}
            <div className="space-y-4 pt-2 border-t border-[#eef5ec]">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  02
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Usage &amp; Order Quantity
                </h2>
              </div>

              <div>
                <Input
                  label="Where will you use this battery?"
                  name="application"
                  value={form.application}
                  onChange={handleChange}
                  placeholder="e.g. Electric bike, sprayer pump, or solar backup"
                  required
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {APPLICATION_PRESETS.map((preset) => {
                    const active = form.application.toLowerCase() === preset.toLowerCase();
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setField('application', preset)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all duration-150 active:scale-95 ${
                          active
                            ? 'bg-[#006d34] text-white border-[#006d34]'
                            : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Input
                  label="How many batteries do you need?"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 50 units"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {QUANTITY_PRESETS.map((qty) => {
                    const active = form.quantity === qty;
                    return (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setField('quantity', qty)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all duration-150 active:scale-95 ${
                          active
                            ? 'bg-[#006d34] text-white border-[#006d34]'
                            : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                        }`}
                      >
                        {qty}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Textarea
                label="Box Size & Extra Details (Optional)"
                name="additionalRequirements"
                value={form.additionalRequirements}
                onChange={handleChange}
                rows={3}
                placeholder="Box size (mm), connector plug type, waterproof case, fast charging, or any special need."
              />
            </div>

            {/* Section 03: Contact Details */}
            <div className="space-y-4 pt-2 border-t border-[#eef5ec]">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  03
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Your Contact Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Rajesh Patel"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="rajesh@company.com"
                  required
                />
              </div>
              <Input
                label="Phone / WhatsApp Number (Optional)"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>

            {error && (
              <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] px-4 py-3 rounded-xl">
                {error}
              </p>
            )}

            <Button
              type="submit"
              isLoading={isLoading}
              size="lg"
              className="w-full group"
              rightIcon={<Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
            >
              Send Custom Request
            </Button>
          </form>

          {/* Right Column: Sticky Live Battery Preview Card (5 cols on Desktop) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            {/* Dark Battery Preview Card */}
            <div className="rounded-2xl bg-[#151e16] text-white p-5 sm:p-6 border border-[#2a382c] shadow-md relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#00d26a]/15 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00d26a]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Live Battery Summary</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#e7f1e4]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      telemetry.completionPct === 100
                        ? 'bg-[#00d26a]'
                        : 'bg-[#00d26a] animate-pulse'
                    }`}
                  />
                  {telemetry.completionPct === 100 ? 'READY' : 'LIVE'}
                </span>
              </div>

              {/* Animated Visual Battery Meter & Total Power */}
              <div className="relative rounded-xl bg-white/5 border border-white/10 p-4 mb-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#bbcbba]">
                      Total Battery Power
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold font-mono text-white mt-0.5 transition-all duration-300">
                      {telemetry.totalWh ? formatEnergy(telemetry.totalWh) : '— Wh'}
                    </p>
                    <p className="text-xs text-[#bbcbba] mt-0.5 font-mono">
                      {telemetry.volts && telemetry.ampHours
                        ? `${telemetry.volts}V × ${telemetry.ampHours}Ah`
                        : 'Enter voltage & capacity'}
                    </p>
                  </div>

                  {/* Animated 5-Bar Battery Graphic */}
                  <div className="flex items-center shrink-0" aria-hidden="true">
                    <div className="flex items-center gap-1 p-1.5 rounded-lg border-2 border-[#00d26a]/60 bg-[#0d140e]">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <span
                          key={bar}
                          className={`w-2.5 h-6 rounded-sm transition-all duration-300 ${
                            bar <= telemetry.activeBars
                              ? 'bg-[#00d26a] shadow-[0_0_8px_rgba(0,210,106,0.5)]'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="w-1.5 h-3.5 rounded-r bg-[#00d26a]/60" />
                  </div>
                </div>
              </div>

              {/* Live 2x2 Summary Grid */}
              <div className="grid grid-cols-2 gap-2.5 mb-4">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#bbcbba]">
                    <Gauge className="w-3 h-3 text-[#00d26a]" />
                    <span>Voltage</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1 truncate">
                    {telemetry.volts ? `${telemetry.volts}V` : form.voltage || 'Not set'}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#bbcbba]">
                    <BatteryCharging className="w-3 h-3 text-[#00d26a]" />
                    <span>Capacity</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1 truncate">
                    {telemetry.ampHours ? `${telemetry.ampHours}Ah` : form.capacity || 'Not set'}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#bbcbba]">
                    <Cpu className="w-3 h-3 text-[#00d26a]" />
                    <span>Cells Inside</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1 truncate">
                    {telemetry.seriesCells
                      ? `~${telemetry.seriesCells}S ${LIFEPO4_VALUE}`
                      : LIFEPO4_VALUE}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#bbcbba]">
                    <Layers className="w-3 h-3 text-[#00d26a]" />
                    <span>Quantity</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1 truncate">
                    {form.quantity || 'Any Qty'}
                  </p>
                </div>
              </div>

              {/* Use Case Preview & Quick WhatsApp Button */}
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono uppercase text-[#bbcbba] shrink-0">
                  Use Case
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  {form.application || 'Pick or type above'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleWhatsAppDiscuss(form)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z" />
                </svg>
                Chat on WhatsApp with Specs
              </button>
            </div>

            {/* Plain-English Quality Promise */}
            <div className="rounded-2xl bg-white border border-[#dce5d9] p-4 sm:p-5 shadow-sm">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#006d34] mb-3">
                Why Build With Us?
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#3c4a3d]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0 mt-0.5" />
                  <span>Grade-A LiFePO₄ cells paired with a reliable safety BMS</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0 mt-0.5" />
                  <span>Built to fit your exact box dimensions and connector plug</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0 mt-0.5" />
                  <span>Tested in Surat for safe charging, voltage, and backup load</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
