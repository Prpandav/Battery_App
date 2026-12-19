import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Handshake,
  Mail,
  Package,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { partnerService } from '../services';
import {
  BATTERY_STANDARDS,
  CANONICAL_CATEGORIES,
  COMPANY_INFO,
  VOLUME_OPTIONS,
} from '../constants';
import { useAsync } from '../hooks/useAsync';
import { getWhatsAppLink } from '../utils';
import type { PartnerFormData } from '../types';

const INITIAL_FORM: PartnerFormData = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  annualVolume: VOLUME_OPTIONS[0].value,
  productInterest: '',
  message: '',
};

const PARTNER_PROCESS = [
  { num: '01', title: 'Apply Online', desc: 'Share your shop & order size' },
  { num: '02', title: 'Quick Review', desc: 'Team checks your area & needs' },
  { num: '03', title: 'Dealer Pricing', desc: 'Get wholesale rate card' },
  { num: '04', title: 'Fast Dispatch', desc: 'Stock & warranty support' },
];

const VOLUME_TIER_META: Record<string, { tier: string; hint: string }> = {
  '1-10': { tier: 'Starter Dealer', hint: 'Great for local bike & battery shops' },
  '11-50': { tier: 'Authorized Dealer', hint: 'Steady monthly wholesale orders' },
  '51-200': { tier: 'Regional Distributor', hint: 'City or district stock supply' },
  '200+': { tier: 'OEM / Bulk Partner', hint: 'Factory volume & custom pack support' },
};

const PRODUCT_INTEREST_CHIPS = CANONICAL_CATEGORIES.map((cat) => cat.label);

const BENEFITS = [
  {
    title: 'Direct Factory Margins',
    desc: `Buy straight from our ${COMPANY_INFO.city} manufacturing unit with fair dealer pricing.`,
  },
  {
    title: 'GST Billing & Documentation',
    desc: 'Proper GST invoice on every wholesale order with clear warranty terms.',
  },
  {
    title: 'Priority Stock Allocation',
    desc: 'Faster dispatch for repeat dealers and scheduled stock replenishment.',
  },
  {
    title: 'OEM & Bulk Sizing',
    desc: `Custom voltage and box sizes supported for larger dealer and fleet orders.`,
  },
];

export default function PartnerPage() {
  const [form, setForm] = useState<PartnerFormData>(INITIAL_FORM);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<PartnerFormData | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const { isLoading, error, execute } = useAsync<null>();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleProductInterest = (item: string) => {
    setForm((prev) => {
      const currentItems = prev.productInterest
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const exists = currentItems.some((s) => s.toLowerCase() === item.toLowerCase());
      const nextItems = exists
        ? currentItems.filter((s) => s.toLowerCase() !== item.toLowerCase())
        : [...currentItems, item];
      return { ...prev, productInterest: nextItems.join(', ') };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await execute(async () => {
        await partnerService.submit(form);
        setSubmittedSnapshot(form);
        setSuccess(true);
        return null;
      });
    } catch {
      // Error state is handled cleanly inside useAsync
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmittedSnapshot(null);
    setSuccess(false);
  };

  const selectedInterests = useMemo(
    () =>
      form.productInterest
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    [form.productInterest],
  );

  const completionPct = useMemo(() => {
    const requiredFields = [form.companyName, form.contactName, form.email, form.phone];
    const filled = requiredFields.filter((v) => v.trim().length > 0).length;
    return Math.round((filled / requiredFields.length) * 100);
  }, [form.companyName, form.contactName, form.email, form.phone]);

  const activeTier = VOLUME_TIER_META[form.annualVolume] ?? VOLUME_TIER_META['1-10'];
  const activeVolumeLabel =
    VOLUME_OPTIONS.find((v) => v.value === form.annualVolume)?.label ?? form.annualVolume;

  const handleWhatsAppPartner = (source: PartnerFormData) => {
    const volLabel =
      VOLUME_OPTIONS.find((v) => v.value === source.annualVolume)?.label ?? source.annualVolume;
    const msg = `Hello ${COMPANY_INFO.name}! I would like to apply as a Partner / Dealer:\n\n• Company: ${source.companyName || 'TBD'}\n• Contact: ${source.contactName || 'TBD'}\n• Phone: ${source.phone || 'TBD'}\n• Expected Volume: ${volLabel}\n• Products: ${source.productInterest || `${BATTERY_STANDARDS.chemistry} Battery Range`}${source.message ? `\n• Notes: ${source.message}` : ''}`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-8">
      {/* Compact Header */}
      <header className="mb-6 sm:mb-7">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#00d26a] animate-pulse" />
          Wholesale &amp; Dealer Program • {COMPANY_INFO.shortLocation}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Partner With {COMPANY_INFO.shortName}
            </h1>
            <p className="text-sm sm:text-[15px] text-[#6c7b6c] mt-1 max-w-2xl">
              Become an authorized dealer or bulk buyer. Get direct factory wholesale prices, tested {BATTERY_STANDARDS.chemistry} batteries, GST invoices, and fast support.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#3c4a3d] bg-white border border-[#dce5d9] rounded-xl px-3.5 py-2 shrink-0 self-start lg:self-auto shadow-sm">
            <Clock className="w-4 h-4 text-[#006d34]" />
            <span>Reply within 48 hours</span>
          </div>
        </div>

        {/* Interactive 4-Step Dealer Onboarding Bar (Desktop) */}
        <div className="hidden md:grid grid-cols-4 gap-3 mt-5">
          {PARTNER_PROCESS.map((step, idx) => {
            const isActive = success ? true : idx === activeStep;
            return (
              <button
                key={step.num}
                type="button"
                onMouseEnter={() => setActiveStep(idx)}
                onFocus={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'bg-white border-[#006d34] shadow-sm ring-1 ring-[#006d34]/15'
                    : 'bg-white/75 border-[#dce5d9] hover:bg-white hover:border-[#bbcbba]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md transition-colors ${
                      isActive ? 'bg-[#006d34] text-white' : 'bg-[#e7f1e4] text-[#006d34]'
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

      {/* Confirmation Screen */}
      {success && submittedSnapshot ? (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#006d34]/30 p-6 sm:p-8 shadow-sm animate-fade-slide-up">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#e7f1e4] border border-[#bbcbba] flex items-center justify-center mb-4">
              <Handshake className="w-8 h-8 text-[#006d34]" />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#006d34] font-semibold">
              Application Sent
            </span>
            <h2 className="text-2xl font-bold text-[#151e16] mt-1">
              Thank You! Application Received
            </h2>
            <p className="text-sm text-[#6c7b6c] mt-2 max-w-md">
              Our team will review your dealer details and contact{' '}
              <span className="font-medium text-[#151e16]">{submittedSnapshot.contactName}</span>{' '}
              within 48 hours.
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-[#f3fcef] border border-[#dce5d9] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Company</p>
              <p className="text-sm font-bold text-[#151e16] truncate">
                {submittedSnapshot.companyName}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Phone</p>
              <p className="text-sm font-bold text-[#151e16] truncate">
                {submittedSnapshot.phone}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Order Volume</p>
              <p className="text-sm font-bold text-[#006d34]">
                {VOLUME_OPTIONS.find((v) => v.value === submittedSnapshot.annualVolume)?.label ||
                  submittedSnapshot.annualVolume}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Tier</p>
              <p className="text-sm font-bold text-[#151e16] truncate">
                {(VOLUME_TIER_META[submittedSnapshot.annualVolume] ?? VOLUME_TIER_META['1-10']).tier}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => handleWhatsAppPartner(submittedSnapshot)}
              leftIcon={<WhatsAppIcon />}
              className="w-full justify-center"
            >
              Chat on WhatsApp Now
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={handleReset}
              className="w-full justify-center"
            >
              Submit Another Application
            </Button>
          </div>
        </div>
      ) : (
        /* Responsive Split Workbench */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Mobile Compact Partner Summary Banner */}
          <div className="lg:hidden rounded-2xl bg-[#151e16] text-white p-3.5 border border-[#2a382c] shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#00d26a]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d26a] animate-pulse" />
                {activeTier.tier}
              </span>
              <span className="text-[11px] font-mono text-[#bbcbba]">
                {completionPct}% filled
              </span>
            </div>
            <p className="text-xs text-[#e7f1e4]">
              Direct factory rates • {BATTERY_STANDARDS.chemistry} range • GST billing &amp; warranty support
            </p>
          </div>

          {/* Left Column: Interactive Partner Form (7 cols on Desktop) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-2xl border border-[#dce5d9] p-4 sm:p-6 lg:p-7 shadow-sm space-y-6"
          >
            {/* Progress Meter */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono font-semibold text-[#3c4a3d] uppercase tracking-wider">
                  Application Progress
                </span>
                <span className="font-mono font-bold text-[#006d34]">{completionPct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#e7f1e4] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#006d34] to-[#00d26a] transition-all duration-500 ease-out"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            {/* Section 01: Business & Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  01
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Business &amp; Contact Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Shop / Company Name"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Patel Auto & Battery Agency"
                  icon={<Building2 className="w-4 h-4" />}
                  required
                />
                <Input
                  label="Your Name"
                  name="contactName"
                  value={form.contactName}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Patel"
                  icon={<User className="w-4 h-4" />}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. sales@yourbusiness.com"
                  icon={<Mail className="w-4 h-4" />}
                  required
                />
                <Input
                  label="Phone / WhatsApp"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  icon={<Phone className="w-4 h-4" />}
                  required
                />
              </div>
            </div>

            {/* Section 02: Order Volume Tier */}
            <div className="space-y-4 pt-2 border-t border-[#eef5ec]">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  02
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Expected Yearly Volume
                </h2>
              </div>

              <div
                role="radiogroup"
                aria-label="Expected annual order volume"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                {VOLUME_OPTIONS.map((opt) => {
                  const selected = form.annualVolume === opt.value;
                  const meta = VOLUME_TIER_META[opt.value];
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setForm((prev) => ({ ...prev, annualVolume: opt.value }))}
                      className={`text-left p-3 rounded-xl border transition-all duration-200 active:scale-95 hover:-translate-y-0.5 ${
                        selected
                          ? 'bg-[#f3fcef] border-[#006d34] ring-2 ring-[#006d34]/15 shadow-sm'
                          : 'bg-white border-[#dce5d9] hover:border-[#bbcbba] hover:bg-[#f9fdf7]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-bold text-xs sm:text-sm text-[#151e16]">
                          {opt.label}
                        </span>
                        {selected && (
                          <span className="w-4 h-4 rounded-full bg-[#006d34] text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] font-mono text-[#006d34] font-semibold">
                        {meta?.tier}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 03: Products & Notes */}
            <div className="space-y-4 pt-2 border-t border-[#eef5ec]">
              <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-2">
                <span className="px-2 py-0.5 rounded-md bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  03
                </span>
                <h2 className="text-sm sm:text-base font-bold text-[#151e16]">
                  Products You Want to Sell
                </h2>
              </div>

              <div>
                <Input
                  label="Batteries of Interest"
                  name="productInterest"
                  value={form.productInterest}
                  onChange={handleChange}
                  placeholder="Pick below or type battery models (e.g. DLB-MOTO-5L, 12Ah Sprayer)"
                  icon={<Package className="w-4 h-4" />}
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PRODUCT_INTEREST_CHIPS.map((chip) => {
                    const active = selectedInterests.includes(chip.toLowerCase());
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleProductInterest(chip)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] rounded-full text-[11px] font-medium border transition-all duration-150 active:scale-95 ${
                          active
                            ? 'bg-[#006d34] text-white border-[#006d34]'
                            : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Textarea
                label="City, Business Type & Notes (Optional)"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us your city/state, shop type (auto parts, solar, agri store), and any special requirement."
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
              Send Partner Application
            </Button>
          </form>

          {/* Right Column: Sticky Wholesale Summary & Benefits (5 cols on Desktop) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            {/* Dark Partner Summary Card */}
            <div className="rounded-2xl bg-[#151e16] text-white p-5 sm:p-6 border border-[#2a382c] shadow-md relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#00d26a]/15 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00d26a]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Partner Summary</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#e7f1e4]">
                  {activeVolumeLabel}
                </span>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4 mb-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#bbcbba]">
                  Selected Partner Level
                </p>
                <p className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                  {activeTier.tier}
                </p>
                <p className="text-xs text-[#00d26a] mt-1">{activeTier.hint}</p>
              </div>

              <div className="space-y-2.5 mb-5 text-xs">
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono uppercase text-[#bbcbba] shrink-0">Company</span>
                  <span className="font-semibold text-white truncate">
                    {form.companyName || 'Your business name'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono uppercase text-[#bbcbba] shrink-0">Products</span>
                  <span className="font-semibold text-white truncate">
                    {form.productInterest || `All ${BATTERY_STANDARDS.chemistry} models`}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleWhatsAppPartner(form)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all"
              >
                <WhatsAppIcon />
                Ask Wholesale Rates on WhatsApp
              </button>

              <p className="text-[11px] text-[#bbcbba] text-center mt-2.5 font-mono">
                Direct Helpline: {COMPANY_INFO.phoneDisplay}
              </p>
            </div>

            {/* Clean Partner Benefits Card */}
            <div className="rounded-2xl bg-white border border-[#dce5d9] p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3.5">
                <Truck className="w-4 h-4 text-[#006d34]" />
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#006d34]">
                  Why Partner With Us
                </h3>
              </div>

              <div className="space-y-3">
                {BENEFITS.map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#006d34] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#151e16]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6c7b6c] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
