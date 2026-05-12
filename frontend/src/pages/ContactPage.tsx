import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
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
  { icon: Mail, label: 'Email', value: 'info@devlithium.in' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
  { icon: MapPin, label: 'Location', value: 'Precision Tech Lab, India' },
  { icon: Clock, label: 'Support Hours', value: 'Mon–Sat, 9AM – 6PM IST' },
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
          {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#dce5d9]"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#e7f1e4] shrink-0">
                <Icon className="w-5 h-5 text-[#006d34]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#6c7b6c] mb-0.5">{label}</p>
                <p className="text-sm font-medium text-[#151e16]">{value}</p>
              </div>
            </div>
          ))}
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
