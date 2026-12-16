import { useState } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { contactService } from '../services';
import { WHATSAPP_CONFIG } from '../constants';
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

const CONTACT_INFO = [
  {
    icon: Phone,
    label: 'Phone / Call',
    value: WHATSAPP_CONFIG.number,
    href: `tel:${WHATSAPP_CONFIG.number.replace(/\s+/g, '')}`,
  },
  { icon: MapPin, label: 'Manufacturing Unit', value: 'Surat, Gujarat, India', href: null },
  { icon: Clock, label: 'Support Hours', value: 'Mon–Sat, 9:00 AM – 6:00 PM IST', href: null },
];

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [success, setSuccess] = useState(false);
  const { isLoading, error, execute } = useAsync<null>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await execute(async () => {
        await contactService.submit(form);
        setSuccess(true);
        setForm(INITIAL_FORM);
        return null;
      });
    } catch {
      // Error state is managed cleanly by useAsync
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-8">
      {/* Compact Header */}
      <header className="mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34] uppercase tracking-wider mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#00d26a] animate-pulse" />
          Direct Support • Surat, Gujarat
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
          Contact DEV Lithium
        </h1>
        <p className="text-sm sm:text-[15px] text-[#6c7b6c] mt-1 max-w-xl">
          Talk directly with our Surat battery team for order updates, compatibility help, or warranty support.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Direct Contact Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {/* Primary Fast WhatsApp Card */}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#151e16] text-white border border-[#2a382c] hover:border-[#00d26a] active:scale-[0.99] transition-all shadow-sm"
          >
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#25D366] text-white shrink-0">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#00d26a] font-semibold">
                Fastest Response
              </p>
              <p className="text-sm sm:text-base font-bold text-white">Chat on WhatsApp</p>
              <p className="text-xs text-[#bbcbba] truncate">Tap to start direct chat with our team</p>
            </div>
          </a>

          {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#dce5d9] shadow-sm">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] shrink-0">
                  <Icon className="w-5 h-5 text-[#006d34]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#6c7b6c] mb-0.5">{label}</p>
                  <p className={`text-sm font-semibold ${href ? 'text-[#006d34]' : 'text-[#151e16]'}`}>
                    {value}
                  </p>
                </div>
              </div>
            );

            return href ? (
              <a
                key={label}
                href={href}
                className="block rounded-2xl hover:border-[#006d34] active:scale-[0.99] transition-transform"
              >
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>

        {/* Right: Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          {success ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-3 text-center bg-white rounded-2xl border border-[#006d34]/30 p-6 sm:p-8 shadow-sm animate-fade-slide-up">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#e7f1e4] border border-[#bbcbba]">
                <CheckCircle2 className="w-7 h-7 text-[#006d34]" />
              </div>
              <h2 className="text-xl font-bold text-[#151e16]">Message Sent!</h2>
              <p className="text-sm text-[#6c7b6c] max-w-xs">
                Thank you for contacting us. We will reply within one business day.
              </p>
              <Button
                variant="secondary"
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={() => setSuccess(false)}
                className="mt-2"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#dce5d9] p-4 sm:p-6 lg:p-7 shadow-sm space-y-4 sm:space-y-5"
            >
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
                  placeholder="e.g. Battery Inquiry"
                  required
                />
              </div>
              <Textarea
                label="Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Write your battery question or requirement..."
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
