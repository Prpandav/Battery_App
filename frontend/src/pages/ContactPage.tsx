import { useState } from 'react';
import { Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { contactService } from '../services';
import type { ContactFormData } from '../types';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const CONTACT_INFO = [
  { icon: Phone, label: 'Phone / WhatsApp', value: '+91 7229059071', href: 'tel:+917229059071' },
  { icon: MapPin, label: 'Location', value: 'Surat, Gujarat, India', href: null },
  { icon: Clock, label: 'Support Hours', value: 'Mon–Sat, 9AM – 6PM IST', href: null },
];

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await contactService.submit(form);
      setSuccess(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-14">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2">
          Get In Touch
        </p>
        <h1 className="text-3xl font-bold text-[#151e16]">Contact Us</h1>
        <p className="text-[#6c7b6c] mt-3 max-w-lg mx-auto">
          Speak directly with the engineers who built your battery. No call centres.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-4">
          {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#dce5d9]"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#e7f1e4] shrink-0">
                <Icon className="w-5 h-5 text-[#006d34]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#6c7b6c] mb-0.5">{label}</p>
                {href ? (
                  <a href={href} className="text-sm font-medium text-[#006d34] hover:underline">{value}</a>
                ) : (
                  <p className="text-sm font-medium text-[#151e16]">{value}</p>
                )}
              </div>
            </div>
          ))}

          {/* WhatsApp quick link */}
          <a
            href="https://wa.me/917229059071?text=Hello%20DEV%20Lithium%20Battery%2C%20I%20have%20an%20enquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-colors"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#25D366] shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z"/>
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium text-[#006d34] mb-0.5">WhatsApp</p>
              <p className="text-sm font-semibold text-[#151e16]">Chat with us directly</p>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          {success ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-4 text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#e7f1e4]">
                <Send className="w-8 h-8 text-[#006d34]" />
              </div>
              <h3 className="text-xl font-semibold text-[#151e16]">Message Sent!</h3>
              <p className="text-[#6c7b6c] max-w-xs">
                We'll get back to you within one business day.
              </p>
              <Button variant="secondary" onClick={() => setSuccess(false)}>
                Send Another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#dce5d9] p-6 lg:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Phone"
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
                  placeholder="Product Inquiry"
                  required
                />
              </div>
              <Textarea
                label="Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                required
              />

              {error && (
                <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] px-4 py-3 rounded-lg">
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
