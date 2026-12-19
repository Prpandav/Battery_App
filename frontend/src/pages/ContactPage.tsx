import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { contactService } from '../services';
import {
  CANONICAL_CATEGORIES,
  COMPANY_INFO,
  ROUTES,
  WHATSAPP_CONFIG,
} from '../constants';
import { useAsync } from '../hooks/useAsync';
import { getWhatsAppLink } from '../utils';
import type { ContactFormData } from '../types';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const TOPIC_PRESETS = [
  `${CANONICAL_CATEGORIES[0].label} Fitment`,
  CANONICAL_CATEGORIES[1].label,
  `${CANONICAL_CATEGORIES[2].label} / ${CANONICAL_CATEGORIES[3].label}`,
  CANONICAL_CATEGORIES[4].label,
  'Charger / Warranty Help',
  'Dealer / Bulk Order',
];

function getSuratSupportStatus(): { isOpen: boolean; label: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: COMPANY_INFO.timezone,
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1);
    const isWorkingDay = COMPANY_INFO.workingDays.includes(weekday);
    const isWorkingHour = hour >= COMPANY_INFO.openHour && hour < COMPANY_INFO.closeHour;

    if (isWorkingDay && isWorkingHour) {
      return { isOpen: true, label: `Team Online Now • ${COMPANY_INFO.supportHoursShort}` };
    }
    return {
      isOpen: false,
      label: `Support Hours: ${COMPANY_INFO.supportHoursShort} (WhatsApp 24/7)`,
    };
  } catch {
    return { isOpen: false, label: COMPANY_INFO.supportHours };
  }
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<ContactFormData | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [success, setSuccess] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const { isLoading, error, execute } = useAsync<null>();

  const supportStatus = getSuratSupportStatus();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleTopicSelect = (topic: string) => {
    setForm((prev) => ({ ...prev, subject: topic }));
  };

  const handleCopyPhone = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.phoneDisplay);
      setCopiedPhone(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API may be blocked in strict contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await execute(async () => {
        await contactService.submit(form);
        setSubmittedSnapshot(form);
        setSuccess(true);
        setForm(INITIAL_FORM);
        return null;
      });
    } catch {
      // Error state is managed cleanly by useAsync
    }
  };

  const waTopicMessage = form.subject
    ? `Hello ${COMPANY_INFO.name}, I have an inquiry regarding: ${form.subject}`
    : WHATSAPP_CONFIG.defaultMessage;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10 lg:py-14">
      {/* ── Page Header + Live IST Status ────────────────────────────────────── */}
      <header className="mb-6 sm:mb-9">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34] tracking-wider mb-3">
          <span
            className={`w-2 h-2 rounded-full ${
              supportStatus.isOpen ? 'bg-[#00d26a] animate-pulse' : 'bg-[#6c7b6c]'
            }`}
          />
          {supportStatus.label}
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#151e16] tracking-tight">
          Contact <span className="text-[#006d34]">{COMPANY_INFO.shortName}</span>
        </h1>
        <p className="text-sm sm:text-base text-[#6c7b6c] mt-1.5 max-w-2xl leading-relaxed">
          Talk directly with our {COMPANY_INFO.city} battery team for fitment help, custom battery pricing,
          warranty questions, or wholesale dealer orders.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* ── Left: Direct Support Cards (5 cols) ─────────────────────────────── */}
        <div className="lg:col-span-5 space-y-3">
          {/* Primary Dark WhatsApp Card */}
          <a
            href={getWhatsAppLink(waTopicMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#151e16] text-white border border-[#2a382c] hover:border-[#00d26a] active:scale-[0.99] transition-all shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#25D366] text-white shrink-0">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold">
                Fastest Response
              </p>
              <p className="text-sm sm:text-base font-bold text-white">Chat on WhatsApp</p>
              <p className="text-xs text-[#bbcbba] truncate">
                {form.subject
                  ? `Pre-filled: ${form.subject}`
                  : `Tap for quick reply from ${COMPANY_INFO.city} team`}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#00d26a] shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Call Card + Separate One-Tap Copy Button */}
          <div className="flex items-center justify-between gap-2 p-4 rounded-2xl bg-white border border-[#dce5d9] shadow-sm">
            <a href={COMPANY_INFO.phoneHref} className="flex items-center gap-3.5 min-w-0 flex-1 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] group-hover:bg-[#006d34] group-hover:text-white text-[#006d34] transition-colors shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#6c7b6c] mb-0.5">Tap to Call</p>
                <p className="text-sm font-bold text-[#006d34] group-hover:underline truncate">
                  {COMPANY_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              aria-label="Copy phone number"
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all active:scale-95 shrink-0 ${
                copiedPhone
                  ? 'bg-[#e6f7ec] border-[#006d34] text-[#006d34]'
                  : 'bg-[#f9fdf7] border-[#dce5d9] text-[#3c4a3d] hover:border-[#006d34]'
              }`}
            >
              {copiedPhone ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Location & Hours Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#dce5d9] shadow-sm">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] shrink-0">
                <MapPin className="w-5 h-5 text-[#006d34]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#6c7b6c] mb-0.5">Manufacturing Unit</p>
                <p className="text-sm font-semibold text-[#151e16]">{COMPANY_INFO.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#dce5d9] shadow-sm">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] shrink-0">
                <Clock className="w-5 h-5 text-[#006d34]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#6c7b6c] mb-0.5">Support Hours</p>
                <p className="text-sm font-semibold text-[#151e16]">{COMPANY_INFO.supportHours}</p>
              </div>
            </div>
          </div>

          {/* Helpful Quick Links */}
          <div className="rounded-2xl bg-[#f9fdf7] border border-[#dce5d9] p-4 space-y-2.5">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#006d34]">
              Looking for something specific?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to={ROUTES.CUSTOM_BUILD}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#dce5d9] hover:border-[#006d34] text-xs font-semibold text-[#151e16] transition-colors"
              >
                <Wrench className="w-3.5 h-3.5 text-[#006d34] shrink-0" />
                Custom Pack
              </Link>
              <Link
                to={ROUTES.WARRANTY}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#dce5d9] hover:border-[#006d34] text-xs font-semibold text-[#151e16] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#006d34] shrink-0" />
                Warranty Help
              </Link>
            </div>
          </div>
        </div>

        {/* ── Right: Interactive Contact Form (7 cols) ────────────────────────── */}
        <div className="lg:col-span-7">
          {success ? (
            <div className="flex flex-col items-center justify-center min-h-[340px] gap-3 text-center bg-white rounded-2xl border border-[#006d34]/30 p-6 sm:p-8 shadow-sm animate-fade-slide-up">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#e7f1e4] border border-[#bbcbba]">
                <CheckCircle2 className="w-7 h-7 text-[#006d34]" />
              </div>
              <h2 className="text-xl font-bold text-[#151e16]">Message Received!</h2>
              <p className="text-sm text-[#6c7b6c] max-w-md leading-relaxed">
                {submittedSnapshot?.name ? (
                  <>
                    Thank you, <strong className="text-[#151e16]">{submittedSnapshot.name}</strong>
                    . We got your inquiry about{' '}
                    <strong className="text-[#151e16]">{submittedSnapshot.subject}</strong> and will
                    reply within one business day.
                  </>
                ) : (
                  'Thank you for reaching out. Our team will reply within one business day.'
                )}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 mt-3 w-full sm:w-auto">
                <a
                  href={getWhatsAppLink(
                    submittedSnapshot
                      ? `Hello ${COMPANY_INFO.name}, I just sent a web inquiry (${submittedSnapshot.subject}) from ${submittedSnapshot.name}.`
                      : WHATSAPP_CONFIG.defaultMessage,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1fb359] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Ping on WhatsApp Too
                </a>
                <Button
                  variant="secondary"
                  leftIcon={<RotateCcw className="w-4 h-4" />}
                  onClick={() => {
                    setSuccess(false);
                    setSubmittedSnapshot(null);
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#dce5d9] p-4 sm:p-6 lg:p-7 shadow-sm space-y-4 sm:space-y-5"
            >
              {/* 1-Tap Quick Topic Selector */}
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#006d34] mb-2">
                  Quick Select Topic (Optional)
                </p>
                <div className="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto scrollbar-hide pb-1">
                  {TOPIC_PRESETS.map((topic) => {
                    const active = form.subject === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleTopicSelect(topic)}
                        className={`px-3 py-1.5 min-h-[36px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all active:scale-95 ${
                          active
                            ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                            : 'bg-[#f3fcef] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Patel"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. rajesh@company.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Phone / WhatsApp"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
                <Input
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Tap a topic above or type subject"
                  required
                />
              </div>

              <Textarea
                label="Your Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us your vehicle, pump, solar load, or question..."
                required
              />

              {error && (
                <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] px-4 py-3 rounded-xl">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                isLoading={isLoading}
                size="lg"
                className="w-full"
                rightIcon={<Send className="w-4 h-4" />}
              >
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
