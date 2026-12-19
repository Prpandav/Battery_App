import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Lock,
  MessageSquare,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { APP_YEAR, COMPANY_INFO, ROUTES } from '../constants';
import { getWhatsAppLink } from '../utils';

const HIGHLIGHTS = [
  {
    icon: EyeOff,
    title: 'Never Sold',
    desc: 'We never sell, rent, or trade your personal details to third parties.',
  },
  {
    icon: MessageSquare,
    title: 'Inquiry Use Only',
    desc: 'We use your contact info to reply to quotes, orders, and support requests.',
  },
  {
    icon: Trash2,
    title: 'Delete Anytime',
    desc: 'Message us on WhatsApp anytime to view, update, or remove your details.',
  },
];

const SECTIONS = [
  {
    id: 'collect',
    num: '01',
    shortLabel: 'Info Collected',
    title: 'Information We Collect',
    content:
      'We collect information you provide when you contact us, request a quote, or submit a partnership application. This includes your name, email address, phone number, and business information. We also automatically collect basic technical details when you visit our website, such as your IP address, browser type, and pages visited.',
  },
  {
    id: 'use',
    num: '02',
    shortLabel: 'How We Use It',
    title: 'How We Use Your Information',
    content:
      'We use this information to respond to your inquiries, process orders and dealer applications, provide technical support, send relevant product updates (with your consent), and improve our website and services. We do not sell, trade, or rent your personal information to third parties.',
  },
  {
    id: 'security',
    num: '03',
    shortLabel: 'Data Security',
    title: 'Data Storage and Security',
    content:
      'Your data is stored on secure servers with industry-standard encryption. We follow practical technical and organizational measures to protect your personal details from unauthorized access, change, or loss, and we keep your data only as long as needed to provide support or meet legal requirements.',
  },
  {
    id: 'cookies',
    num: '04',
    shortLabel: 'Cookies',
    title: 'Cookies',
    content:
      'Our website uses cookies to improve browsing performance and understand site traffic. Essential cookies help the site work properly, while analytics cookies show which pages visitors use most. You can disable cookies anytime in your browser settings, though some features may be affected.',
  },
  {
    id: 'third-party',
    num: '05',
    shortLabel: 'Third Parties',
    title: 'Third-Party Services',
    content:
      'We may use trusted third-party services for hosting and analytics. Those providers maintain their own privacy policies, and we only share the minimum information needed to run our website and support your requests.',
  },
  {
    id: 'rights',
    num: '06',
    shortLabel: 'Your Rights',
    title: 'Your Rights',
    content: `You can ask to access, correct, or delete your personal data at any time, or withdraw consent for product update messages. To make a request, message us on WhatsApp (${COMPANY_INFO.phoneDisplay}) and our team will respond promptly.`,
  },
  {
    id: 'changes',
    num: '07',
    shortLabel: 'Policy Updates',
    title: 'Changes to This Policy',
    content:
      'We may update this privacy policy from time to time. When significant changes are made, we will post the updated version on this page so you can stay informed.',
  },
  {
    id: 'contact',
    num: '08',
    shortLabel: 'Contact',
    title: 'Contact for Privacy Questions',
    content: `If you have any questions about this privacy policy or how we handle your data, reach out directly to our ${COMPANY_INFO.city} team on WhatsApp (${COMPANY_INFO.phoneDisplay}).`,
  },
];

const ALL_IDS = SECTIONS.map((s) => s.id);

export default function PrivacyPage() {
  const [openIds, setOpenIds] = useState<string[]>(ALL_IDS);

  const allExpanded = openIds.length === SECTIONS.length;

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : ALL_IDS);
  };

  const handleJump = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const el = document.getElementById(`privacy-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10 lg:py-14">
      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <header className="mb-7 sm:mb-9">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] text-[11px] font-mono font-semibold uppercase tracking-wider mb-3">
          <Lock className="w-3.5 h-3.5" />
          Privacy &amp; Data • Updated {APP_YEAR}
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#151e16] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-[#6c7b6c] mt-2 max-w-2xl leading-relaxed">
          Plain-English summary of how <strong className="text-[#151e16]">{COMPANY_INFO.name}</strong>{' '}
          collects, protects, and uses the contact details you share with us.
        </p>
      </header>

      {/* ── 3 Simple Trust Highlights ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-7 sm:mb-9">
        {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white border border-[#dce5d9] p-4 shadow-sm flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-[#e7f1e4] flex items-center justify-center text-[#006d34] shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-[#151e16] text-sm mb-0.5">{title}</h2>
              <p className="text-xs text-[#6c7b6c] leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Quick Jump Strip + Expand / Collapse All Control ────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-1">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => handleJump(section.id)}
              className="px-3 py-1.5 min-h-[34px] rounded-full bg-white border border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34] text-xs font-semibold text-[#3c4a3d] whitespace-nowrap shrink-0 transition-colors active:scale-95"
            >
              {section.num} · {section.shortLabel}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="self-start sm:self-auto min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#e7f1e4] text-[#006d34] text-xs font-semibold hover:bg-[#dce5d9] transition-colors shrink-0"
        >
          {allExpanded ? (
            <>
              Collapse All <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              Expand All <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* ── Collapsible Policy Sections ─────────────────────────────────────── */}
      <div className="space-y-3 mb-9">
        {SECTIONS.map((section) => {
          const isOpen = openIds.includes(section.id);
          return (
            <section
              key={section.id}
              id={`privacy-${section.id}`}
              className="scroll-mt-24 rounded-2xl bg-white border border-[#dce5d9] overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                className="w-full min-h-[52px] flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 text-left hover:bg-[#f9fdf7] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#e7f1e4] text-[#006d34] text-xs font-mono font-bold shrink-0">
                    {section.num}
                  </span>
                  <h2 className="font-bold text-[#151e16] text-sm sm:text-base leading-snug">
                    {section.title}
                  </h2>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#006d34] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#006d34] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-[#eef5ec] animate-fade-slide-up">
                  <p className="text-xs sm:text-sm text-[#3c4a3d] leading-relaxed">
                    {section.content}
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* ── Bottom Data Request / Help Card ─────────────────────────────────── */}
      <div className="rounded-2xl bg-[#151e16] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00d26a]/15 border border-[#00d26a]/30 flex items-center justify-center text-[#00d26a] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Questions About Your Data?</h2>
            <p className="text-xs sm:text-sm text-[#bbcbba] mt-0.5 leading-relaxed">
              Request access, updates, or removal of your contact details directly on WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <a
            href={getWhatsAppLink(`Hello ${COMPANY_INFO.name}, I have a question regarding my personal data / privacy policy.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] active:scale-[0.98] transition-all"
          >
            <WhatsAppIcon className="w-4 h-4" />
            WhatsApp Team
          </a>
          <Link
            to={ROUTES.CONTACT}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Contact Page
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
